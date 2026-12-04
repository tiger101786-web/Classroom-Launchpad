const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../app.js"), "utf8");
function functionsBetween(start, end) {
  return source.slice(source.indexOf(start), source.indexOf(end));
}

(async () => {
  let pendingTimer;
  let reply;
  const env = {
    AbortController,
    resolveInitialSharedState: null,
    window: {
      setTimeout(callback, delay) { pendingTimer = { callback, delay }; return 1; },
      clearTimeout() { pendingTimer = null; }
    },
    document: { hidden: false },
    screen: { name: "home" },
    classTimer: { status: "idle" },
    authSession: { role: "guest" },
    postingBlocked: false,
    isSignedIn: () => env.authSession.role !== "guest",
    sharedSnapshot: () => "",
    sharedBackend: { enabled: true, loadState: () => new Promise(resolve => { reply = resolve; }) }
  };
  const context = vm.createContext(env);
  const run = code => vm.runInContext(code, context);
  run(functionsBetween("let sharedSyncTimer =", "function refreshVisibleClassroomPass"));
  run(functionsBetween("async function loadSharedState(", "function setScreen("));
  run("Math.random = () => 0.5; startSharedSync()");
  assert.equal(pendingTimer.delay, 20000);
  run("Math.random = () => 0.75; scheduleSharedSync()");
  assert(pendingTimer.delay > 20000, "Tabs use independent jitter");
  run('Math.random = () => 0.5; changeAuthSession({role:"student"}); scheduleSharedSync()');
  assert.equal(pendingTimer.delay, 10000);
  run('classTimer.status = "running"; scheduleSharedSync()');
  assert.equal(pendingTimer.delay, 4000);
  run('classTimer.status = "idle"; screen.name = "messages"; scheduleSharedSync()');
  assert.equal(pendingTimer.delay, 4000);
  run("document.hidden = true; scheduleSharedSync()");
  assert.equal(pendingTimer, null);
  run("document.hidden = false; scheduleSharedSync(true)");
  assert.equal(pendingTimer.delay, 1000);
  const lateStudentState = run("loadSharedState()");
  run("scheduleSharedSync()");
  assert.equal(pendingTimer, null, "No overlapping background poll");
  run('changeAuthSession({role:"guest"})');
  reply({ auth: { role: "student" } });
  await lateStudentState;
  assert.equal(env.authSession.role, "guest", "Late signed-in responses cannot restore the session after logout");
  env.sharedBackend.loadState = async () => { throw new Error("Service unavailable"); };
  await run("loadSharedState()");
  assert.equal(pendingTimer.delay, 8000);
  await run("loadSharedState()");
  assert.equal(pendingTimer.delay, 16000);
  console.log("PASS: shared refresh timing, hidden tabs, failure backoff, and sign-out race");
})().catch(error => { console.error(error); process.exitCode = 1; });
