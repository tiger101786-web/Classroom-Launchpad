const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { chromium } = require("playwright");

async function verifyStartup(browser, origin, role, failureMode = "") {
  const context = await browser.newContext();
  try {
    if (role === "teacher") {
      const login = await context.request.post(origin + "/api/auth/teacher", {
        headers: { Origin: origin }, data: { pin: "654321" }
      });
      assert.equal(login.status(), 200);
    }
    const page = await context.newPage();
    // Freeze only the browser clock so the real scheduler runs with no wall-clock wait.
    await page.clock.install({ time: new Date("2026-12-01T12:00:00Z") });
    await page.clock.pauseAt(new Date("2026-12-01T12:00:01Z"));
    const errors = [];
    let requests = 0;
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/api/state", route => {
      requests++;
      if (requests === 1 && failureMode === "hang") return;
      return failureMode === "abort" && requests === 1 ? route.abort() : route.continue();
    });
    await page.goto(origin);
    if (failureMode === "hang") {
      await page.waitForFunction(() => activeSharedStateRequest !== null, null, { polling: 20 });
      await page.clock.fastForward(15001);
    }
    await page.waitForFunction(() => sharedSyncStarted && sharedSyncTimer !== null, null, { polling: 20 });
    assert.equal(requests, 1, role + " startup reads shared state once");
    await page.clock.fastForward(failureMode ? 1000 : 4500);
    assert.equal(requests, 1, "An idle homepage no longer polls every four seconds");
    await page.clock.fastForward(failureMode ? 2700 : 24000);
    const initial = await page.evaluate(() => window.launchpadInitialSharedState);
    assert.equal(initial?.auth?.role, role, "Startup consumers receive the first successful state");
    await page.waitForFunction(() => !activeSharedStateRequest && sharedSyncFailures === 0, null, { polling: 20 });
    assert.equal(requests, 2, "One scheduled refresh, including recovery after a failed startup");
    assert.equal(await page.evaluate(() => authSession.authenticated), role === "teacher");
    assert.equal(await page.locator(".companion-picker select").isEnabled(), role === "teacher");
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
}

(async () => {
  const origin = "http://127.0.0.1:8198";
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shared-startup-"));
  const server = spawn(process.execPath, ["server.js"], {
    cwd: path.resolve(__dirname, ".."),
    env: { ...process.env, PORT: "8198", DATA_DIR: dir, SESSION_SECRET: "test", TEACHER_PIN: "654321" },
    stdio: "ignore"
  });
  let browser;
  try {
    for (let attempt = 0; attempt < 100; attempt++) {
      try { if ((await fetch(origin + "/api/health")).ok) break; } catch {}
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    const installed = [
      "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
    ].find(file => fs.existsSync(file));
    browser = await chromium.launch({ executablePath: installed });
    await verifyStartup(browser, origin, "guest");
    await verifyStartup(browser, origin, "teacher");
    await verifyStartup(browser, origin, "guest", "abort");
    await verifyStartup(browser, origin, "guest", "hang");
    console.log("PASS: guest and teacher startup share one request, idle polling is staggered, and failed startup recovers for initial-state consumers.");
  } finally {
    await browser?.close();
    server.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
