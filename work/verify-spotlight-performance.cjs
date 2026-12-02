"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const server = fs.readFileSync(path.join(root, "server.js"), "utf8");
function extract(source, name) {
  const start = source.indexOf(`function ${name}(`);
  assert(start >= 0, name);
  const end = source.indexOf("\n}", start);
  return source.slice(start, end + 2);
}

// Access checks must remain identical, and file lookup must not normalize the
// entire collection or calculate other projects' likes for every thumbnail.
let normalized = 0;
const context = vm.createContext({
  Date,
  cleanText: value => String(value || "").trim(),
  normalizeStudentSpotlights: items => { normalized += items.length; return items; }
});
vm.runInContext(`${extract(server, "canViewStudentSpotlight")}\n${extract(server, "findStudentSpotlight")}`, context);
const now = Date.now();
for (const role of ["teacher", "student", "guest"]) {
  for (const status of ["published", "hidden"]) {
    for (const expiresAt of ["", new Date(now - 1000).toISOString(), new Date(now + 1000).toISOString()]) {
      const item = { status, expiresAt };
      const expected = role === "teacher" || (role === "student" && status === "published" && (!expiresAt || Date.parse(expiresAt) > now));
      assert.equal(context.canViewStudentSpotlight(item, { role }, now), expected);
    }
  }
}
assert.equal(context.canViewStudentSpotlight(null, { role: "teacher" }), false);
assert.equal(context.canViewStudentSpotlight({ status: "published" }, null), false);
const records = Array.from({ length: 1000 }, (_, i) => ({ id: String(i) }));
assert.equal(context.findStudentSpotlight({ studentSpotlights: records }, "999").id, "999");
assert.equal(normalized, 1);

const names = [
  "escapeHtml", "spotlightMediaUrl", "spotlightThumbnailUrl", "googleSlidesPreviewInfo",
  "renderSpotlightArtwork", "renderSpotlightLike", "renderStudentSpotlightCard",
  "spotlightCollectionKey", "studentSpotlightCollections", "renderStudentSpotlightFolderCollage",
  "renderStudentSpotlightPage", "renderDashboardStudentSpotlights", "applyStudentSpotlightSearch",
  "attachStudentSpotlightSearch", "applySpotlightDashboardSearch", "attachSpotlightDashboardSearch"
];

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.SPOTLIGHT_BROWSER_CHANNEL ? { channel: process.env.SPOTLIGHT_BROWSER_CHANNEL } : {}) });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setContent('<main id="app"></main>');
    await page.addScriptTag({ content: `
      let studentSpotlights = Array.from({length: 1000}, (_, i) => ({
        id: String(i), title: 'Project ' + String(i).padStart(4, '0'), displayName: 'Student ' + String(i).padStart(4, '0'),
        studentName: 'Student ' + i, studentEmail: 'student' + i + '@example.test', grade: String(3 + i % 5),
        collectionName: 'Large Assignment', description: 'Creative work', status: 'published', hasMedia: false,
        projectUrl: 'https://example.test/project/' + i, likeCount: 2, likedByMe: false
      }));
      let spotlightCollectionFilter = 'large assignment', spotlightGradeFilter = 'all';
      let spotlightSearchQuery = '', spotlightDashboardSearchQuery = '', spotlightFolderSearchQuery = '';
      let authSession = {role: 'student'}, hideTeacherSpotlightLikes = false;
      const sharedBackend = {enabled: true};
      let spotlightEditorId = '', spotlightStatusMessage = '', approvedStudents = [];
      const isSignedIn = () => true;
      const pageHeader = () => '';
      const emptyCard = text => '<div class="empty-card">' + text + '</div>';
      ${names.map(name => extract(app, name)).join("\n")}
      const root = document.getElementById('app');
      root.innerHTML = renderStudentSpotlightPage();
      attachStudentSpotlightSearch();
    ` });
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 1000, "All projects must be visible without loading more");
    assert.equal(await page.getByRole("button", { name: /show more/i }).count(), 0);
    await page.locator("#studentSpotlightSearch").fill("Student 0999");
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 1);
    assert.equal(await page.locator('.student-spotlight-card:visible [data-action="spotlightLike"]').getAttribute("data-id"), "999");
    assert.equal(await page.locator('.student-spotlight-card:visible [data-action="open"]').getAttribute("data-url"), "https://example.test/project/999");
    await page.locator("#studentSpotlightSearch").fill("Student 0999 Project 0999");
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 1, "Existing phrase searches must keep matching");
    await page.locator("#studentSpotlightSearch").fill("nothing matches");
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 0);
    assert(await page.locator("#studentSpotlightSearchEmpty").isVisible());
    await page.locator("#studentSpotlightSearch").fill("");
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 1000);
    await page.evaluate(() => { spotlightGradeFilter = "7"; document.getElementById("app").innerHTML = renderStudentSpotlightPage(); attachStudentSpotlightSearch(); });
    await page.locator("#studentSpotlightSearch").fill("Student 0999");
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 1);
    await page.locator("#studentSpotlightSearch").fill("Student 0998");
    assert.equal(await page.locator(".student-spotlight-card:visible").count(), 0);
    await page.evaluate(() => { authSession = {role: "teacher"}; document.getElementById("app").innerHTML = renderDashboardStudentSpotlights(); attachSpotlightDashboardSearch(); });
    assert.equal(await page.locator(".spotlight-dashboard-card:visible").count(), 1000);
    await page.locator("#spotlightDashboardSearch").fill("student999@example.test");
    assert.equal(await page.locator(".spotlight-dashboard-card:visible").count(), 1);
    assert.equal(await page.locator('.spotlight-dashboard-card:visible [data-action="editStudentSpotlight"]').getAttribute("data-id"), "999");
    assert.equal(await page.locator('.spotlight-dashboard-card:visible [data-action="deleteStudentSpotlight"]').getAttribute("data-id"), "999");
    await page.locator("#spotlightDashboardSearch").fill("");
    assert.equal(await page.locator(".spotlight-dashboard-card:visible").count(), 1000);
    assert.equal(await page.getByRole("button", { name: /show more/i }).count(), 0);
    assert.equal(await page.locator('[data-action="editStudentSpotlight"]').evaluateAll(buttons => new Set(buttons.map(button => button.dataset.id)).size), 1000);
    assert.deepEqual(errors, []);
    console.log("PASS: all 1,000 projects remain visible without Show more; search, grades, project controls, and media visibility remain intact; media lookup normalizes one record.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
