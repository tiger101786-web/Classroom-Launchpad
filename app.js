const categories = [
  "Typing Practice",
  "Social Studies & Science",
  "Computer Skills",
  "Review Games",
  "Logic Games",
  "Reading & Math",
  "Creative Projects",
  "Class Videos"
];

const LAUNCHPAD_FEEDBACK_TYPES = [
  "Website suggestion",
  "Feature request",
  "Bug or glitch",
  "Broken link",
  "Other"
];
const CLASSROOM_PASS_DESTINATIONS = [
  "Restroom",
  "Water",
  "Office",
  "Nurse",
  "Teacher Errand",
  "Other Approved Reason"
];

const CLASSROOM_EXPECTATIONS = Array.isArray(window.COLT_ASSISTANT_KNOWLEDGE?.classroomRules)
  && window.COLT_ASSISTANT_KNOWLEDGE.classroomRules.length
  ? window.COLT_ASSISTANT_KNOWLEDGE.classroomRules.map(rule => String(rule))
  : [
      "Stay on approved websites.",
      "Work quietly.",
      "Keep headphone volume low.",
      "Do not switch activities without permission.",
      "Ask before visiting an unlisted website.",
      "Use respectful and school-appropriate language."
    ];

const DEFAULT_TEACHER_PIN = "1017";
const LEGACY_DEFAULT_PINS = ["123", "1234"];
const DEFAULT_DAILY_LAUNCH = {
  message: "Check the board for today's first task, then choose a teacher-approved activity or resource.",
  updatedAt: ""
};
const CLASSROOM_GRADES = ["4", "5", "6", "7"];
const DAILY_LAUNCH_REQUEST_ID = "__daily_launch__";
const DEFAULT_CLASS_TIMER = {
  title: "Work Time",
  status: "idle",
  durationSeconds: 600,
  remainingSeconds: 600,
  endAt: "",
  updatedAt: ""
};
const CLASS_TIMER_REQUEST_ID = "__class_timer__";
const classTimerTitles = ["Work Time", "Test Time", "Project Time", "Student Pick", "Study Time"];
const DEFAULT_RANDOM_ACTIVITY_SETTINGS = {
  locked: false,
  updatedAt: ""
};
const RANDOM_ACTIVITY_REQUEST_ID = "__random_activity__";
const COLT_RUN_URL = "internal:colt-run";
const COLT_RUN_SHARE_PATH = "/colt-run";
const GOOGLE_CLASSROOM_URL = "https://classroom.google.com/";

function isDirectColtRunPath() {
  return window.location.pathname.replace(/\/+$/, "") === COLT_RUN_SHARE_PATH;
}

function coltRunShareUrl() {
  return new URL(COLT_RUN_SHARE_PATH, window.location.origin).href;
}

const HOME_PROFILE_VIDEOS = [
  "assets/optimized-home/mr-nieves-colts.mp4",
  "assets/home-profile-02.mp4",
  "assets/home-profile-03.mp4",
  "assets/optimized-home/home-profile-04.mp4",
  "assets/home-profile-05.mp4",
  "assets/optimized-home/home-profile-06.mp4",
  "assets/optimized-home/home-profile-07.mp4",
  "assets/optimized-home/home-profile-08.mp4",
  "assets/optimized-home/home-profile-09.mp4",
  "assets/optimized-home/home-profile-10.mp4",
  "assets/optimized-home/home-profile-11.mp4",
  "assets/home-profile-12.mp4"
];
const HOME_PROFILE_QUEUE_KEY = "classroomLaunchpadHomeProfileQueueV1";
const HOME_PROFILE_LAST_KEY = "classroomLaunchpadHomeProfileLastV1";
const HOME_NAVIGATION_COLLAPSED_KEY = "classroomLaunchpadHomeNavigationCollapsedV1";
const COLT_CORNER_SEEN_TOPICS_KEY = "classroomLaunchpadColtCornerSeenTopicsV1";
const HOME_NAVIGATION_ITEMS = [
  { id: "home-top", label: "Home", icon: '<svg viewBox="0 0 24 24" focusable="false"><path d="M3 11.5 12 4l9 7.5"></path><path d="M5.5 10.5V20h13v-9.5M9.5 20v-6h5v6"></path></svg>' },
  { id: "home-launch", label: "My Launchpad", icon: '<svg viewBox="0 0 24 24" focusable="false"><path d="M9 15c0-6 5-11 12-12 0 7-5 12-11 12l-1-1Z"></path><circle cx="16" cy="8" r="2"></circle><path d="m10 9-5 1-2 5 6-1m6 0-1 6-5 1 1-6M6 17l-3 4m4-1-1 2"></path></svg>' },
  { id: "home-expectations", label: "Expectations", icon: '<svg viewBox="0 0 24 24" focusable="false"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z"></path></svg>' },
  { id: "home-categories", label: "Website Categories", icon: '<svg viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M5.2 7.5h13.6M5.2 16.5h13.6M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21M12 3c-2.4 2.5-3.6 5.5-3.6 9S9.6 18.5 12 21"></path></svg>' },
  { id: "home-student-spotlight", label: "Student Spotlight", icon: '<svg viewBox="0 0 24 24" focusable="false"><rect class="spotlight-board-top" x="3.2" y="3.4" width="17.6" height="2.2" rx="1.1"></rect><rect class="spotlight-board" x="4.8" y="5.8" width="14.4" height="10.2" rx=".65"></rect><path class="spotlight-board-accent" d="m12 7.3 1.05 2.15 2.38.35-1.72 1.67.4 2.36L12 12.72l-2.11 1.11.4-2.36-1.72-1.67 2.38-.35L12 7.3Zm-4.65.15.38.78.86.12-.62.61.15.85-.77-.4-.77.4.15-.85-.62-.61.86-.12.38-.78Zm9.45 5.25.38.78.86.12-.62.61.15.85-.77-.4-.77.4.15-.85-.62-.61.86-.12.38-.78Z"></path><path class="spotlight-board-stand" d="M10.9 15.5h2.2v2.05l4.2 3.55-1.45 1.5L12 19.35 8.15 22.6 6.7 21.1l4.2-3.55Z"></path></svg>', requiresAuth: true },
  { id: "home-google-classroom", label: "Google Classroom", icon: '<img src="assets/google-classroom.svg?v=20260905-crimson1" alt="">' },
  { id: "home-classroom-pass", label: "Classroom Pass", icon: '<svg viewBox="0 0 24 24" focusable="false"><path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7Z"></path><path d="M9 7v2M9 11v2M9 15v2"></path></svg>' },
  { id: "home-colt-corner", label: "Colt Corner", icon: '<svg viewBox="0 0 24 24" focusable="false"><path class="message-bubble" d="M3 4.5h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H9l-3.5 3v-3H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z"></path><path class="message-bubble" d="M10 13.5h9a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v2l-2.5-2H10a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Z"></path><circle class="message-dot" cx="5" cy="8.5" r="1"></circle><circle class="message-dot" cx="9" cy="8.5" r="1"></circle><circle class="message-dot" cx="13" cy="8.5" r="1"></circle><circle class="message-dot" cx="12" cy="16.5" r=".85"></circle><circle class="message-dot" cx="15" cy="16.5" r=".85"></circle><circle class="message-dot" cx="18" cy="16.5" r=".85"></circle></svg>' },
  { id: "home-feedback", label: "Suggest or Report", icon: "&#9993;" }
];

function shuffledHomeProfileIndexes() {
  const indexes = HOME_PROFILE_VIDEOS.map((_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

function selectHomeProfileVideo() {
  try {
    const lastIndex = Number(localStorage.getItem(HOME_PROFILE_LAST_KEY));
    let queue = JSON.parse(localStorage.getItem(HOME_PROFILE_QUEUE_KEY) || "[]");
    const validQueue = Array.isArray(queue)
      && new Set(queue).size === queue.length
      && queue.every(index => Number.isInteger(index) && index >= 0 && index < HOME_PROFILE_VIDEOS.length);
    if (!validQueue || !queue.length) queue = shuffledHomeProfileIndexes();
    if (queue.length > 1 && queue[0] === lastIndex) {
      const replacementIndex = queue.findIndex(index => index !== lastIndex);
      [queue[0], queue[replacementIndex]] = [queue[replacementIndex], queue[0]];
    }
    const selectedIndex = queue.shift();
    localStorage.setItem(HOME_PROFILE_QUEUE_KEY, JSON.stringify(queue));
    localStorage.setItem(HOME_PROFILE_LAST_KEY, String(selectedIndex));
    return HOME_PROFILE_VIDEOS[selectedIndex];
  } catch (error) {
    return HOME_PROFILE_VIDEOS[Math.floor(Math.random() * HOME_PROFILE_VIDEOS.length)];
  }
}

const homeProfileVideo = selectHomeProfileVideo();

let deferredVideoObserver = null;
let homeNavigationObserver = null;

function isPreferredResponsiveVideo(video) {
  const mobileLayout = window.matchMedia("(max-width: 720px)").matches;
  if (video.classList.contains("hero-bg-video")) return !mobileLayout;
  if (video.classList.contains("hero-colt-mobile-video")) return mobileLayout;
  return true;
}

function loadDeferredVideo(video) {
  if (!video || video.dataset.videoLoaded === "true" || !isPreferredResponsiveVideo(video)) return;
  const sources = Array.from(video.querySelectorAll("source[data-src]"));
  if (!sources.length) return;
  sources.forEach(source => {
    source.src = source.dataset.src;
  });
  video.dataset.videoLoaded = "true";
  video.preload = "metadata";
  video.load();
  if (video.autoplay) video.play().catch(() => {});
}

function observeDeferredVideos(root = document) {
  const videos = Array.from(root.querySelectorAll("video")).filter(video => video.querySelector("source[data-src]"));
  if (!videos.length) return;
  if (!("IntersectionObserver" in window)) {
    videos.forEach(loadDeferredVideo);
    return;
  }
  if (!deferredVideoObserver) {
    deferredVideoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!isPreferredResponsiveVideo(entry.target)) return;
        loadDeferredVideo(entry.target);
        deferredVideoObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px", threshold: 0.25 });
  }
  videos.forEach(video => deferredVideoObserver.observe(video));
}

function refreshResponsiveVideos() {
  document.querySelectorAll(".hero-bg-video, .hero-colt-mobile-video").forEach(video => {
    if (isPreferredResponsiveVideo(video)) {
      const rect = video.getBoundingClientRect();
      if (rect.bottom >= -80 && rect.top <= window.innerHeight + 80) loadDeferredVideo(video);
    } else if (!video.paused) {
      video.pause();
    }
  });
}

window.addEventListener("resize", refreshResponsiveVideos, { passive: true });

const categoryIcons = {
  "Typing Practice": "⌨",
  "Social Studies & Science": "🌎",
  "Computer Skills": "💻",
  "Review Games": "★",
  "Logic Games": '<svg class="logic-lightbulb-icon" viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d="M9 18h6M10 21h4M8.4 14.2A6.2 6.2 0 1 1 15.6 14.2c-.8.7-1.2 1.5-1.3 2.3h-4.6c-.1-.8-.5-1.6-1.3-2.3Z"></path><path d="M12 1V.5M4.2 4.2l-.7-.7M19.8 4.2l.7-.7M2 11h-1M22 11h1"></path></svg>',
  "Reading & Math": "📚",
  "Creative Projects": "✎",
  "Class Videos": "▶"
};

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function cloneLinks(items) {
  return JSON.parse(JSON.stringify(items));
}

function normalizeSharedLinks(items) {
  return (Array.isArray(items) ? items : []).flatMap(item => {
    if (!item || typeof item !== "object") return [];
    const title = String(item.title || "").trim();
    const url = String(item.url || "").trim();
    const rawCategory = String(item.category || "").trim();
    const category = rawCategory === "Reading & Math Practice" ? "Reading & Math" : rawCategory;
    if (!title || !url || !category) return [];
    return [{
      id: String(item.id || makeId()),
      title,
      instruction: String(item.instruction || "").trim(),
      url,
      category,
      active: item.active !== false,
      todayChoice: Boolean(item.todayChoice)
    }];
  });
}

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  const source = String(text || "").replace(/^\uFEFF/, "");
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (character === '"') {
      if (quoted && source[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      row.push(value.trim());
      value = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      row.push(value.trim());
      if (row.some(cell => cell)) rows.push(row);
      row = [];
      value = "";
    } else {
      value += character;
    }
  }
  row.push(value.trim());
  if (row.some(cell => cell)) rows.push(row);
  return rows;
}

function parseStudentRosterCsv(text) {
  const rows = parseCsvRows(text);
  if (rows.length < 2) throw new Error("The roster file does not contain any student rows.");
  const headers = rows[0].map(header => header.toLowerCase().replace(/[^a-z]/g, ""));
  const emailIndex = headers.findIndex(header => ["email", "schoolemail", "studentemail"].includes(header));
  const nameIndex = headers.findIndex(header => ["name", "studentname"].includes(header));
  const gradeIndex = headers.findIndex(header => ["grade", "studentgrade"].includes(header));
  const activationCodeIndex = headers.findIndex(header => ["activationcode", "code", "studentactivationcode"].includes(header));
  if (emailIndex < 0 || nameIndex < 0) throw new Error("The roster must include Student Name and School Email columns.");
  return rows.slice(1).map(row => ({
    email: row[emailIndex] || "",
    name: row[nameIndex] || "",
    grade: gradeIndex >= 0 ? row[gradeIndex] || "" : "",
    activationCode: activationCodeIndex >= 0 ? row[activationCodeIndex] || "" : ""
  })).filter(student => student.email && student.name);
}

function parseStudentPasswordResetCsv(text) {
  const rows = parseCsvRows(text);
  if (rows.length < 2) throw new Error("The password list does not contain any student rows.");
  const headers = rows[0].map(header => header.toLowerCase().replace(/[^a-z]/g, ""));
  const emailIndex = headers.findIndex(header => ["email", "schoolemail", "studentemail", "googleaccountemail"].includes(header));
  const passwordIndex = headers.findIndex(header => ["password", "newpassword", "launchpadpassword"].includes(header));
  if (emailIndex < 0 || passwordIndex < 0) throw new Error("The list must include School Email and Password columns.");
  const students = rows.slice(1).map(row => ({
    email: row[emailIndex] || "",
    newPassword: row[passwordIndex] || ""
  })).filter(student => student.email || student.newPassword);
  if (!students.length) throw new Error("The password list does not contain any student rows.");
  if (students.some(student => !student.email || !student.newPassword)) throw new Error("Every student row must include both an email and a password.");
  return students;
}

function normalizeRequests(items) {
  return (Array.isArray(items) ? items : []).filter(item => item && item.id !== DAILY_LAUNCH_REQUEST_ID && item.id !== CLASS_TIMER_REQUEST_ID && item.id !== RANDOM_ACTIVITY_REQUEST_ID).map(item => ({
    id: item.id || makeId(),
    studentName: item.studentName || "",
    studentEmail: String(item.studentEmail || "").trim().toLowerCase(),
    grade: item.grade || "",
    feedbackType: LAUNCHPAD_FEEDBACK_TYPES.includes(item.feedbackType) ? item.feedbackType : "Website suggestion",
    websiteName: item.websiteName || "",
    createdAt: item.createdAt || new Date().toISOString()
  }));
}

function normalizeProfileAvatarUrl(value) {
  const url = String(value || "");
  return /^\/api\/profile-avatar\/[a-f0-9]{64}\?v=\d+$/.test(url) ? url : "";
}

function normalizeThreads(items) {
  return (Array.isArray(items) ? items : []).map(item => {
    const replies = Array.isArray(item.replies) ? item.replies.map(reply => ({
      id: reply.id || makeId(),
      studentName: reply.studentName || "",
      grade: reply.grade || "",
      message: reply.message || "",
      avatarUrl: normalizeProfileAvatarUrl(reply.avatarUrl),
      profileFrame: normalizeProfileFrame(reply.profileFrame),
      profileBanner: window.ProfileBanners.normalize(reply.profileBanner),
      nameStyle: window.ProfileNameStyles.normalize(reply.nameStyle),
      createdAt: reply.createdAt || new Date().toISOString()
    })) : [];
    return {
      id: item.id || makeId(),
      title: item.title || item.message || "Class Topic",
      studentName: item.studentName || "",
      grade: item.grade || "",
      audienceGrade: String(item.audienceGrade || ""),
      body: item.body || item.message || "",
      avatarUrl: normalizeProfileAvatarUrl(item.avatarUrl),
      profileFrame: normalizeProfileFrame(item.profileFrame),
      profileBanner: window.ProfileBanners.normalize(item.profileBanner),
      nameStyle: window.ProfileNameStyles.normalize(item.nameStyle),
      replies,
      createdAt: item.createdAt || new Date().toISOString()
    };
  });
}
function normalizeMutedStudents(items) {
  return (Array.isArray(items) ? items : []).map(item => ({
    id: item.id || makeId(),
    name: item.name || "",
    normalized: item.normalized || normalizeStudentName(item.name || ""),
    createdAt: item.createdAt || new Date().toISOString()
  })).filter(item => item.name && item.normalized);
}

function normalizeDailyLaunch(item) {
  const legacyMessage = item && typeof item.message === "string" ? item.message.trim() : "";
  const legacy = {
    message: legacyMessage || DEFAULT_DAILY_LAUNCH.message,
    updatedAt: item && typeof item.updatedAt === "string" ? item.updatedAt : ""
  };
  const incomingGrades = item && item.grades && typeof item.grades === "object" ? item.grades : {};
  return {
    grades: Object.fromEntries(CLASSROOM_GRADES.map(grade => {
      const source = incomingGrades[grade];
      const message = source && typeof source.message === "string" ? source.message.trim() : "";
      return [grade, {
        message: message || legacy.message,
        updatedAt: source && typeof source.updatedAt === "string" ? source.updatedAt : legacy.updatedAt
      }];
    })),
    activeGrade: CLASSROOM_GRADES.includes(String(item && item.activeGrade || "")) ? String(item.activeGrade) : "",
    requiresLogin: Boolean(item && item.requiresLogin)
  };
}

function dailyLaunchRecord(grade = "") {
  const normalized = normalizeDailyLaunch(dailyLaunch);
  const selectedGrade = CLASSROOM_GRADES.includes(String(grade))
    ? String(grade)
    : (isTeacher() ? teacherDailyLaunchGrade : String(authSession.grade || ""));
  return normalized.grades[selectedGrade] || { ...DEFAULT_DAILY_LAUNCH };
}

function dailyLaunchRequestMarker(launch = dailyLaunch) {
  const record = dailyLaunchRecord(isTeacher() ? teacherDailyLaunchGrade : String(authSession.grade || ""));
  return {
    id: DAILY_LAUNCH_REQUEST_ID,
    studentName: "__system__",
    grade: "",
    websiteName: record.message,
    createdAt: record.updatedAt || new Date().toISOString()
  };
}

function extractDailyLaunchFromRequests(items) {
  const marker = (Array.isArray(items) ? items : []).find(item => item && item.id === DAILY_LAUNCH_REQUEST_ID);
  if (!marker) return null;
  return normalizeDailyLaunch({
    message: marker.websiteName,
    updatedAt: marker.createdAt
  });
}

function normalizeClassTimer(item) {
  const title = item && typeof item.title === "string" && classTimerTitles.includes(item.title) ? item.title : DEFAULT_CLASS_TIMER.title;
  const allowedStatus = new Set(["idle", "running", "paused", "ended"]);
  let status = item && allowedStatus.has(item.status) ? item.status : DEFAULT_CLASS_TIMER.status;
  const durationSeconds = Math.max(60, Math.min(7200, Number(item && item.durationSeconds) || DEFAULT_CLASS_TIMER.durationSeconds));
  let remainingSeconds = Math.max(0, Math.min(7200, Number(item && item.remainingSeconds) || durationSeconds));
  const endAt = item && typeof item.endAt === "string" ? item.endAt : "";
  if (status === "running" && endAt) {
    remainingSeconds = Math.max(0, Math.ceil((new Date(endAt).getTime() - Date.now()) / 1000));
    if (remainingSeconds <= 0) status = "ended";
  }
  return {
    title,
    status,
    durationSeconds,
    remainingSeconds,
    endAt: status === "running" ? endAt : "",
    updatedAt: item && typeof item.updatedAt === "string" ? item.updatedAt : ""
  };
}

function classTimerRequestMarker(timer = classTimer) {
  const normalized = normalizeClassTimer(timer);
  return {
    id: CLASS_TIMER_REQUEST_ID,
    studentName: "__system__",
    grade: "",
    websiteName: JSON.stringify(normalized),
    createdAt: normalized.updatedAt || new Date().toISOString()
  };
}

function extractClassTimerFromRequests(items) {
  const marker = (Array.isArray(items) ? items : []).find(item => item && item.id === CLASS_TIMER_REQUEST_ID);
  if (!marker) return null;
  try {
    return normalizeClassTimer(JSON.parse(marker.websiteName || "{}"));
  } catch {
    return null;
  }
}

function normalizeRandomActivitySettings(item) {
  return {
    locked: Boolean(item && item.locked),
    updatedAt: item && typeof item.updatedAt === "string" ? item.updatedAt : ""
  };
}

function randomActivityRequestMarker(settings = randomActivitySettings) {
  const normalized = normalizeRandomActivitySettings(settings);
  return {
    id: RANDOM_ACTIVITY_REQUEST_ID,
    studentName: "__system__",
    grade: "",
    websiteName: JSON.stringify(normalized),
    createdAt: normalized.updatedAt || new Date().toISOString()
  };
}

function extractRandomActivitySettingsFromRequests(items) {
  const marker = (Array.isArray(items) ? items : []).find(item => item && item.id === RANDOM_ACTIVITY_REQUEST_ID);
  if (!marker) return null;
  try {
    return normalizeRandomActivitySettings(JSON.parse(marker.websiteName || "{}"));
  } catch {
    return null;
  }
}

function chooseSharedRandomActivitySettings(primary, fallback) {
  const first = primary ? normalizeRandomActivitySettings(primary) : null;
  const second = fallback ? normalizeRandomActivitySettings(fallback) : null;
  if (!first) return second || { ...DEFAULT_RANDOM_ACTIVITY_SETTINGS };
  if (!second) return first;
  const firstTime = Date.parse(first.updatedAt || "") || 0;
  const secondTime = Date.parse(second.updatedAt || "") || 0;
  return secondTime > firstTime ? second : first;
}

function chooseSharedClassTimer(primary, fallback) {
  const first = primary ? normalizeClassTimer(primary) : null;
  const second = fallback ? normalizeClassTimer(fallback) : null;
  if (!first) return second || { ...DEFAULT_CLASS_TIMER };
  if (!second) return first;
  const firstTime = Date.parse(first.updatedAt || "") || 0;
  const secondTime = Date.parse(second.updatedAt || "") || 0;
  return secondTime > firstTime ? second : first;
}

const isGitHubPagesHost = /\.github\.io$/i.test(window.location.hostname);

let resolveInitialSharedState;
window.launchpadInitialSharedState = new Promise(resolve => { resolveInitialSharedState = resolve; });

const sharedBackend = {
  enabled: ["http:", "https:"].includes(window.location.protocol) && !isGitHubPagesHost,
  async request(path, options = {}) {
    if (!this.enabled) return null;
    const response = await fetch(path, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const payload = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(payload && payload.error ? payload.error : `Request failed: ${response.status}`);
      error.status = response.status;
      error.code = payload && payload.code;
      throw error;
    }
    return payload;
  },
  loadState(signal) {
    return this.request("/api/state", { signal });
  },
  saveThreads(threads) {
    return this.request("/api/threads", { method: "PUT", body: JSON.stringify({ threads }) });
  },
  sendDirectMessage(studentEmail, message) {
    return this.request("/api/direct-messages", {
      method: "POST",
      body: JSON.stringify({ studentEmail, message })
    });
  },
  markDirectMessagesRead(studentEmail) {
    return this.request("/api/direct-messages/read", {
      method: "PATCH",
      body: JSON.stringify({ studentEmail })
    });
  },
  submitTopic(topic) {
    return this.request("/api/threads", {
      method: "POST",
      body: JSON.stringify({ title: topic.title, message: topic.body, grades: topic.grades })
    });
  },
  submitReply(threadId, reply) {
    return this.request(`/api/threads/${encodeURIComponent(threadId)}/replies`, {
      method: "POST",
      body: JSON.stringify({ message: reply.message })
    });
  },
  deleteThread(threadId) {
    return this.request(`/api/threads/${encodeURIComponent(threadId)}`, { method: "DELETE", body: "{}" });
  },
  deleteReply(threadId, replyId) {
    return this.request(`/api/threads/${encodeURIComponent(threadId)}/replies/${encodeURIComponent(replyId)}`, {
      method: "DELETE",
      body: "{}"
    });
  },
  moderatePost(postId, update) {
    return this.request(`/api/moderation/${encodeURIComponent(postId)}`, {
      method: "PATCH",
      body: JSON.stringify(update)
    });
  },
  saveLinks(links, signal) {
    return this.request("/api/links", { method: "PUT", body: JSON.stringify({ links }), signal });
  },
  saveMutedStudents(students) {
    return this.request("/api/muted-students", { method: "PUT", body: JSON.stringify({ mutedStudents: students }) });
  },
  saveWebsiteRequests(requests) {
    return this.request("/api/website-requests", { method: "PUT", body: JSON.stringify({ websiteRequests: requests }) });
  },
  loadAssignments() {
    return this.request("/api/assignments");
  },
  createAssignment(assignment) {
    return this.request("/api/assignments", { method: "POST", body: JSON.stringify(assignment) });
  },
  updateAssignment(id, assignment) {
    return this.request(`/api/assignments/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(assignment) });
  },
  async uploadAssignmentAttachment(id, file) {
    if (!this.enabled) return null;
    const response = await fetch(`/api/assignments/${encodeURIComponent(id)}/attachment`, {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
        "X-File-Name": encodeURIComponent(file.name)
      },
      body: file
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) throw new Error(payload && payload.error ? payload.error : `Attachment upload failed: ${response.status}`);
    return payload;
  },
  removeAssignmentAttachment(id) {
    return this.request(`/api/assignments/${encodeURIComponent(id)}/attachment`, { method: "DELETE", body: "{}" });
  },
  deleteAssignment(id) {
    return this.request(`/api/assignments/${encodeURIComponent(id)}`, { method: "DELETE", body: "{}" });
  },
  createStudentSpotlight(spotlight) {
    return this.request("/api/student-spotlights", { method: "POST", body: JSON.stringify(spotlight) });
  },
  updateStudentSpotlight(id, spotlight) {
    return this.request(`/api/student-spotlights/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(spotlight) });
  },
  async uploadStudentSpotlightFile(id, file, kind = "file") {
    const response = await fetch(`/api/student-spotlights/${encodeURIComponent(id)}/${kind}`, {
      method: "POST",
      headers: { "Content-Type": file.type || "application/octet-stream", "X-File-Name": encodeURIComponent(file.name) },
      body: file
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) throw new Error(payload && payload.error ? payload.error : `Upload failed: ${response.status}`);
    return payload;
  },
  removeStudentSpotlightFile(id) {
    return this.request(`/api/student-spotlights/${encodeURIComponent(id)}/file`, { method: "DELETE", body: "{}" });
  },
  deleteStudentSpotlight(id) {
    return this.request(`/api/student-spotlights/${encodeURIComponent(id)}`, { method: "DELETE", body: "{}" });
  },
  async submitAssignment(id, file, note) {
    if (!this.enabled) return null;
    const response = await fetch(`/api/assignments/${encodeURIComponent(id)}/submissions`, {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
        "X-File-Name": encodeURIComponent(file.name),
        "X-Submission-Note": encodeURIComponent(note || "")
      },
      body: file
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(payload && payload.error ? payload.error : `Upload failed: ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return payload;
  },
  async previewSubmissionFile(file) {
    if (!this.enabled) return null;
    const response = await fetch("/api/submissions/preview", {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
        "X-File-Name": encodeURIComponent(file.name)
      },
      body: file
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) throw new Error(payload && payload.error ? payload.error : "This file could not be previewed.");
    return payload.preview;
  },
  async loadSubmissionPreview(id) {
    const payload = await this.request(`/api/submissions/${encodeURIComponent(id)}/preview`);
    return payload.preview;
  },
  async loadSubmissionFile(id) {
    const response = await fetch(`/api/submissions/${encodeURIComponent(id)}/file?view=inline`, {
      credentials: "same-origin"
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      throw new Error(payload && payload.error ? payload.error : "This document could not be loaded.");
    }
    return response.blob();
  },
  async loadAssignmentAttachment(id) {
    const response = await fetch(`/api/assignments/${encodeURIComponent(id)}/attachment?view=inline`, {
      credentials: "same-origin",
      cache: "no-store"
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      throw new Error(payload && payload.error ? payload.error : "This assignment document could not be loaded.");
    }
    return response.blob();
  },
  submitAssignmentLink(id, project) {
    return this.request(`/api/assignments/${encodeURIComponent(id)}/link-submissions`, {
      method: "POST",
      body: JSON.stringify(project)
    });
  },
  reviewSubmission(id, update) {
    return this.request(`/api/submissions/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(update) });
  },
  deleteSubmission(id) {
    return this.request(`/api/submissions/${encodeURIComponent(id)}`, { method: "DELETE", body: "{}" });
  },
  loadClassroomPass() {
    return this.request("/api/classroom-pass");
  },
  startClassroomPass(destination) {
    return this.request("/api/classroom-pass/start", {
      method: "POST",
      body: JSON.stringify({ destination })
    });
  },
  returnClassroomPass() {
    return this.request("/api/classroom-pass/return", { method: "POST", body: "{}" });
  },
  updateClassroomPassConfig(config) {
    return this.request("/api/classroom-pass/config", { method: "PATCH", body: JSON.stringify(config) });
  },
  closeClassroomPass(id) {
    return this.request(`/api/classroom-pass/${encodeURIComponent(id)}`, { method: "PATCH", body: "{}" });
  },
  deleteClassroomPass(id) {
    return this.request(`/api/classroom-pass/${encodeURIComponent(id)}`, { method: "DELETE", body: "{}" });
  },
  saveDailyLaunch(launch) {
    return this.request("/api/daily-launch", {
      method: "PUT",
      body: JSON.stringify({ message: launch.message, grade: launch.grade, grades: launch.grades })
    });
  },
  saveClassTimer(timer) {
    return this.request("/api/class-timer", { method: "PUT", body: JSON.stringify({ classTimer: timer }) });
  },
  saveRandomActivitySettings(settings) {
    return this.request("/api/random-activity", { method: "PUT", body: JSON.stringify({ randomActivity: settings }) });
  },
  loadLeaderboards() {
    return this.request("/api/leaderboards");
  },
  submitLeaderboardEntry(entry) {
    return this.request("/api/leaderboards", { method: "POST", body: JSON.stringify({ entry }) });
  },
  importLeaderboards(leaderboards) {
    return this.request("/api/leaderboards/import", { method: "PUT", body: JSON.stringify({ leaderboards }) });
  },
  loadAuthConfig() {
    return this.request("/api/auth/config", { signal: AbortSignal.timeout(15000) });
  },
  loadSession() {
    return this.request("/api/auth/session", { signal: AbortSignal.timeout(15000) });
  },
  registerStudent(account) {
    return this.request("/api/auth/register", { method: "POST", body: JSON.stringify(account) });
  },
  loginStudent(email, password) {
    return this.request("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  },
  changeStudentPassword(newPassword) {
    return this.request("/api/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ newPassword })
    });
  },
  async uploadProfileAvatar(file) {
    if (!this.enabled) return null;
    const response = await fetch("/api/profile-avatar", {
      method: "POST",
      headers: { "Content-Type": "image/jpeg" },
      body: file
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) throw new Error(payload && payload.error ? payload.error : "The profile picture could not be saved.");
    return payload;
  },
  removeProfileAvatar() {
    return this.request("/api/profile-avatar", { method: "DELETE", body: "{}" });
  },  teacherLogin(pin) {
    return this.request("/api/auth/teacher", { method: "POST", body: JSON.stringify({ pin }) });
  },
  logout() {
    return this.request("/api/auth/logout", { method: "POST", body: "{}" });
  },
  changeTeacherPin(pin) {
    return this.request("/api/auth/teacher-pin", { method: "PUT", body: JSON.stringify({ pin }) });
  },
  loadApprovedStudents() {
    return this.request("/api/approved-students");
  },
  importApprovedStudents(entries) {
    const body = Array.isArray(entries) ? { students: entries } : { emails: entries };
    return this.request("/api/approved-students/import", { method: "PUT", body: JSON.stringify(body) });
  },
  removeApprovedStudent(email) {
    return this.request(`/api/approved-students/${encodeURIComponent(email)}`, { method: "DELETE", body: "{}" });
  },
  resetStudentCode(email) {
    return this.request(`/api/approved-students/${encodeURIComponent(email)}/reset-code`, { method: "POST", body: "{}" });
  },
  setStudentPassword(email, newPassword) {
    return this.request(`/api/approved-students/${encodeURIComponent(email)}/password`, {
      method: "PUT",
      body: JSON.stringify({ newPassword })
    });
  },
  setStudentPasswordsBulk(students) {
    return this.request("/api/approved-students/passwords/bulk", {
      method: "PUT",
      body: JSON.stringify({ students })
    });
  },
  regenerateStudentCodes() {
    return this.request("/api/approved-students/regenerate-codes", { method: "POST", body: "{}" });
  }
};

const kahootTemplate = {
  title: "Kahoot",
  url: "https://kahoot.it/",
  category: "Review Games",
  instruction: "Join a teacher-approved Kahoot review game."
};

const quizletTemplate = {
  title: "Quizlet",
  url: "https://quizlet.com/",
  category: "Review Games",
  instruction: "Study with a teacher-approved review set."
};

const exploreTemplate = {
  title: "Explore.org",
  url: "https://explore.org/",
  category: "Social Studies & Science",
  instruction: "Explore a teacher-approved live nature or science resource."
};

const geoguessrTemplate = {
  title: "GeoGuessr",
  url: "https://www.geoguessr.com/",
  category: "Social Studies & Science",
  instruction: "Explore geography with a teacher-approved map activity."
};

const worldGeographyGamesTemplate = {
  title: "World Geography Games",
  url: "https://world-geography-games.com/?utm_source=chatgpt.com",
  category: "Social Studies & Science",
  instruction: "Practice world geography with teacher-approved map games."
};

const ztypeTemplate = {
  title: "ZType",
  url: "https://zty.pe/",
  category: "Typing Practice",
  instruction: "Practice keyboard accuracy by typing the falling words."
};

const typingDotComTemplate = {
  title: "Typing.com",
  url: "https://www.typing.com/?utm_source=chatgpt.com",
  category: "Typing Practice",
  instruction: "Practice keyboarding lessons and typing accuracy."
};

const songMakerTemplate = {
  title: "Song-Maker",
  url: "https://musiclab.chromeexperiments.com/Song-Maker/",
  category: "Creative Projects",
  instruction: "Create a school-appropriate song or sound pattern."
};

const jerryLawsonTemplate = {
  title: "Jerry Lawson Game/Editor",
  url: "https://www.google.com/logos/2022/lawson/r1201/lawson.html",
  category: "Creative Projects",
  instruction: "Create or play a school-appropriate game in the Jerry Lawson editor."
};

const preziTemplate = {
  title: "Prezi",
  url: "https://prezi.com/",
  category: "Creative Projects",
  instruction: "Create or view a school-appropriate presentation."
};

const bandLabTemplate = {
  title: "BandLab",
  url: "https://www.bandlab.com/?lang=en",
  category: "Creative Projects",
  instruction: "Create or explore a school-appropriate music project."
};

const oneNoteTemplate = {
  title: "OneNote",
  url: "https://onenote.cloud.microsoft/en-us/",
  category: "Creative Projects",
  instruction: "Organize notes or create a school-appropriate notebook project."
};

const googleDocsTemplate = {
  title: "Google Docs",
  url: "https://docs.google.com/document/u/0/",
  category: "Creative Projects",
  instruction: "Write or edit a school-appropriate document."
};

const site123Template = {
  title: "SITE123",
  url: "https://www.site123.com/",
  category: "Creative Projects",
  instruction: "Create a school-appropriate website or page."
};

const beInternetAwesomeTemplate = {
  title: "Be Internet Awesome",
  url: "https://beinternetawesome.withgoogle.com/en_us",
  category: "Computer Skills",
  instruction: "Practice safe, smart, and kind internet habits."
};

const tinkercadTemplate = {
  title: "Tinkercad",
  url: "https://www.tinkercad.com/",
  category: "Computer Skills",
  instruction: "Create a school-appropriate 3D design or coding project."
};

const mouseAccuracyTemplate = {
  title: "Mouse Accuracy",
  url: "https://mouseaccuracy.com/",
  category: "Computer Skills",
  instruction: "Practice careful mouse movement and clicking accuracy."
};

const computerSkillsCourseTemplate = {
  title: "Computer Skills Course",
  url: "https://www.wistechopen.org/basic-computer-skills-mooc#1",
  category: "Computer Skills",
  instruction: "Watch tutorials, take pre-test, practice key skills."
};

const mathPlaygroundTemplate = {
  title: "Math Playground",
  url: "https://www.mathplayground.com/logic-games.html?utm_source=chatgpt.com",
  category: "Logic Games",
  instruction: "Play a teacher-approved logic or problem-solving game."
};

const coolmathGamesTemplate = {
  title: "Coolmath Games",
  url: "https://www.coolmathgames.com/c/logic-games?utm_source=chatgpt.com",
  category: "Logic Games",
  instruction: "Play a teacher-approved logic game."
};

const prodigyTemplate = {
  title: "Prodigy",
  url: "https://www.prodigygame.com/main-en/prodigy-math?utm_source=chatgpt.com",
  category: "Logic Games",
  instruction: "Practice math and problem solving in a teacher-approved game."
};

const chessOnlineTemplate = {
  title: "Chess Online",
  url: "https://www.chess.com/?utm_source=chatgpt.com",
  category: "Logic Games",
  instruction: "Practice strategy and problem solving with chess."
};

const tetrisTemplate = {
  title: "Tetris",
  url: "https://play.tetris.com/",
  category: "Logic Games",
  instruction: "Practice spatial reasoning with a teacher-approved puzzle game."
};

const jigsawExplorerTemplate = {
  title: "Jigsaw Explorer",
  url: "https://www.jigsawexplorer.com/",
  category: "Logic Games",
  instruction: "Build a teacher-approved jigsaw puzzle quietly."
};

const mecabricksTemplate = {
  title: "Mecabricks",
  url: "https://www.mecabricks.com/",
  category: "Logic Games",
  instruction: "Build a school-appropriate 3D brick model."
};

const coltRunTemplate = {
  title: "Colt Run",
  url: COLT_RUN_URL,
  category: "Logic Games",
  instruction: "Guide the Colt through a platform challenge and reach the finish flag."
};

const defaultLinks = [
  { title: "TypingClub", url: "https://www.typingclub.com/", category: "Typing Practice", instruction: "Complete one typing lesson quietly." },
  { title: "Nitro Type", url: "https://www.nitrotype.com/", category: "Typing Practice", instruction: "Practice typing speed while racing." },
  { title: "Dance Mat Typing", url: "https://www.dancemattypingguide.com/", category: "Typing Practice", instruction: "Practice beginner keyboarding skills." },
  { ...ztypeTemplate },
  { ...typingDotComTemplate },
  { title: "Seterra Geography", url: "https://www.geoguessr.com/quiz/seterra", category: "Social Studies & Science", instruction: "Practice map skills and geography quizzes." },
  { title: "National Geographic Kids Countries", url: "https://kids.nationalgeographic.com/geography/countries", category: "Social Studies & Science", instruction: "Research a country and write down three facts." },
  { title: "Google Earth", url: "https://earth.google.com/web", category: "Social Studies & Science", instruction: "Explore a location in our world." },
  { ...exploreTemplate },
  { ...geoguessrTemplate },
  { ...worldGeographyGamesTemplate },
  { title: "Common Sense Digital Citizenship", url: "https://www.commonsense.org/education/digital-citizenship", category: "Computer Skills", instruction: "Review internet safety and digital citizenship topics." },
  { title: "GCFGlobal Computer Basics", url: "https://www.learnfree.org/series/computer-basics?utm_source=chatgpt.com", category: "Computer Skills", instruction: "Practice basic computer skills." },
  { ...beInternetAwesomeTemplate },
  { ...tinkercadTemplate },
  { ...mouseAccuracyTemplate },
  { ...computerSkillsCourseTemplate },
  { title: "Gimkit", url: "https://www.gimkit.com/", category: "Review Games", instruction: "Join a teacher-approved review game." },
  { title: "Blooket", url: "https://www.blooket.com/", category: "Review Games", instruction: "Join a teacher-approved review game." },
  { ...kahootTemplate },
  { title: "Wayground, formerly Quizizz", url: "https://wayground.com/", category: "Review Games", instruction: "Join a teacher-approved quiz or review activity." },
  { ...quizletTemplate },
  { ...mathPlaygroundTemplate },
  { ...coolmathGamesTemplate },
  { ...prodigyTemplate },
  { ...chessOnlineTemplate },
  { ...tetrisTemplate },
  { ...jigsawExplorerTemplate },
  { ...mecabricksTemplate },
  { ...coltRunTemplate },
  { title: "Canva", url: "https://www.canva.com/", category: "Creative Projects", instruction: "Create a school-appropriate design or mini-poster." },
  { title: "Google Slides", url: "https://workspace.google.com/products/slides/", category: "Creative Projects", instruction: "Work on a school presentation or slide project." },
  { title: "Pixilart", url: "https://www.pixilart.com/", category: "Creative Projects", instruction: "Create school-appropriate pixel art." },
  { ...songMakerTemplate },
  { ...jerryLawsonTemplate },
  { ...preziTemplate },
  { ...bandLabTemplate },
  { ...oneNoteTemplate },
  { ...googleDocsTemplate },
  { ...site123Template },
  { title: "YouTube", url: "https://www.youtube.com/?app=desktop", category: "Class Videos", instruction: "Replace this with a teacher-approved video link." },
  { title: "PBS LearningMedia", url: "https://www.pbslearningmedia.org/", category: "Class Videos", instruction: "Explore teacher-approved educational videos." },
  { title: "Google Arts & Culture", url: "https://artsandculture.google.com/", category: "Class Videos", instruction: "Explore art, history, and culture collections." }
].map(link => ({ ...link, id: makeId(), active: true, todayChoice: false }));

const store = {
  linksKey: "earlyFinisherLinks",
  pinKey: "earlyFinisherPin",
  themeKey: "classroomLaunchpadTheme",
  requestsKey: "classroomLaunchpadWebsiteRequests",
  threadsKey: "classroomLaunchpadMessages",
  mutedStudentsKey: "classroomLaunchpadMutedStudents",
  dailyLaunchKey: "classroomLaunchpadDailyLaunch",
  classTimerKey: "classroomLaunchpadClassTimer",
  randomActivityKey: "classroomLaunchpadRandomActivity",
  loadLinks() {
    const raw = localStorage.getItem(this.linksKey);
    if (!raw) {
      this.saveLinks(defaultLinks);
      return cloneLinks(defaultLinks);
    }
    try {
      const parsed = JSON.parse(raw);
      let hydrated = parsed.map(item => ({
        active: true,
        todayChoice: false,
        ...item,
        category: item.category === "Social Studies"
          ? "Social Studies & Science"
          : item.category === "Reading & Math Practice"
            ? "Reading & Math"
            : item.category
      })).filter(item => item.title !== "GCFGlobal Internet Safety").map(item => {
        if (item.title === "GCFGlobal Computer Basics") {
          return {
            ...item,
            url: "https://www.learnfree.org/series/computer-basics?utm_source=chatgpt.com",
            instruction: "Practice basic computer skills."
          };
        }
        if (item.title === "YouTube" && item.url === "https://www.youtube.com/") {
          return { ...item, url: "https://www.youtube.com/?app=desktop" };
        }
        if (item.title === "Jigsaw Explorer") {
          return { ...item, url: "https://www.jigsawexplorer.com/" };
        }
        if (item.title === "Google Earth") {
          return { ...item, instruction: "Explore a location in our world." };
        }
        if (item.url === "https://www.wistechopen.org/basic-computer-skills-mooc#1") {
          return { ...item, instruction: computerSkillsCourseTemplate.instruction };
        }
        return item;
      });
      const migrationKey = "earlyFinisherKahootAdded";
      const hasKahoot = hydrated.some(item => item.title.trim().toLowerCase() === "kahoot");
      if (!localStorage.getItem(migrationKey) && !hasKahoot) {
        hydrated = [...hydrated, { ...kahootTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(migrationKey, "true");
      const quizletMigrationKey = "earlyFinisherQuizletAdded";
      const hasQuizlet = hydrated.some(item => item.url.trim().toLowerCase() === "https://quizlet.com/");
      if (!localStorage.getItem(quizletMigrationKey) && !hasQuizlet) {
        hydrated = [...hydrated, { ...quizletTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(quizletMigrationKey, "true");
      const scienceMigrationKey = "earlyFinisherScienceExploreAdded";
      const hasExplore = hydrated.some(item => item.url.trim().toLowerCase() === "https://explore.org/");
      if (!localStorage.getItem(scienceMigrationKey) && !hasExplore) {
        hydrated = [...hydrated, { ...exploreTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(scienceMigrationKey, "true");
      const geoguessrMigrationKey = "earlyFinisherGeoguessrAdded";
      const hasGeoguessr = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.geoguessr.com/");
      if (!localStorage.getItem(geoguessrMigrationKey) && !hasGeoguessr) {
        hydrated = [...hydrated, { ...geoguessrTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(geoguessrMigrationKey, "true");
      const worldGeographyGamesMigrationKey = "earlyFinisherWorldGeographyGamesAdded";
      const hasWorldGeographyGames = hydrated.some(item => item.url.trim().toLowerCase() === "https://world-geography-games.com/?utm_source=chatgpt.com");
      if (!localStorage.getItem(worldGeographyGamesMigrationKey) && !hasWorldGeographyGames) {
        hydrated = [...hydrated, { ...worldGeographyGamesTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(worldGeographyGamesMigrationKey, "true");
      const ztypeMigrationKey = "earlyFinisherZtypeAdded";
      const hasZtype = hydrated.some(item => item.url.trim().toLowerCase() === "https://zty.pe/");
      if (!localStorage.getItem(ztypeMigrationKey) && !hasZtype) {
        hydrated = [...hydrated, { ...ztypeTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(ztypeMigrationKey, "true");
      const typingDotComMigrationKey = "earlyFinisherTypingDotComAdded";
      const hasTypingDotCom = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.typing.com/?utm_source=chatgpt.com");
      if (!localStorage.getItem(typingDotComMigrationKey) && !hasTypingDotCom) {
        hydrated = [...hydrated, { ...typingDotComTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(typingDotComMigrationKey, "true");
      const songMakerMigrationKey = "earlyFinisherSongMakerAdded";
      const hasSongMaker = hydrated.some(item => item.url.trim().toLowerCase() === "https://musiclab.chromeexperiments.com/song-maker/");
      if (!localStorage.getItem(songMakerMigrationKey) && !hasSongMaker) {
        hydrated = [...hydrated, { ...songMakerTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(songMakerMigrationKey, "true");
      const jerryLawsonMigrationKey = "earlyFinisherJerryLawsonAdded";
      const hasJerryLawson = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.google.com/logos/2022/lawson/r1201/lawson.html");
      if (!localStorage.getItem(jerryLawsonMigrationKey) && !hasJerryLawson) {
        hydrated = [...hydrated, { ...jerryLawsonTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(jerryLawsonMigrationKey, "true");
      const preziMigrationKey = "earlyFinisherPreziAdded";
      const hasPrezi = hydrated.some(item => item.url.trim().toLowerCase() === "https://prezi.com/");
      if (!localStorage.getItem(preziMigrationKey) && !hasPrezi) {
        hydrated = [...hydrated, { ...preziTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(preziMigrationKey, "true");
      const beInternetAwesomeMigrationKey = "earlyFinisherBeInternetAwesomeAdded";
      const hasBeInternetAwesome = hydrated.some(item => item.url.trim().toLowerCase() === "https://beinternetawesome.withgoogle.com/en_us");
      if (!localStorage.getItem(beInternetAwesomeMigrationKey) && !hasBeInternetAwesome) {
        hydrated = [...hydrated, { ...beInternetAwesomeTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(beInternetAwesomeMigrationKey, "true");
      const tinkercadMigrationKey = "earlyFinisherTinkercadAdded";
      const hasTinkercad = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.tinkercad.com/");
      if (!localStorage.getItem(tinkercadMigrationKey) && !hasTinkercad) {
        hydrated = [...hydrated, { ...tinkercadTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(tinkercadMigrationKey, "true");
      const mathPlaygroundMigrationKey = "earlyFinisherMathPlaygroundAdded";
      const hasMathPlayground = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.mathplayground.com/logic-games.html?utm_source=chatgpt.com");
      if (!localStorage.getItem(mathPlaygroundMigrationKey) && !hasMathPlayground) {
        hydrated = [...hydrated, { ...mathPlaygroundTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(mathPlaygroundMigrationKey, "true");
      const coolmathGamesMigrationKey = "earlyFinisherCoolmathGamesAdded";
      const hasCoolmathGames = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.coolmathgames.com/c/logic-games?utm_source=chatgpt.com");
      if (!localStorage.getItem(coolmathGamesMigrationKey) && !hasCoolmathGames) {
        hydrated = [...hydrated, { ...coolmathGamesTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(coolmathGamesMigrationKey, "true");
      const prodigyMigrationKey = "earlyFinisherProdigyAdded";
      const hasProdigy = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.prodigygame.com/main-en/prodigy-math?utm_source=chatgpt.com");
      if (!localStorage.getItem(prodigyMigrationKey) && !hasProdigy) {
        hydrated = [...hydrated, { ...prodigyTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(prodigyMigrationKey, "true");
      const chessOnlineMigrationKey = "earlyFinisherChessOnlineAdded";
      const hasChessOnline = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.chess.com/?utm_source=chatgpt.com");
      if (!localStorage.getItem(chessOnlineMigrationKey) && !hasChessOnline) {
        hydrated = [...hydrated, { ...chessOnlineTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(chessOnlineMigrationKey, "true");
      const tetrisMigrationKey = "earlyFinisherTetrisAdded";
      const hasTetris = hydrated.some(item => item.url.trim().toLowerCase() === "https://play.tetris.com/");
      if (!localStorage.getItem(tetrisMigrationKey) && !hasTetris) {
        hydrated = [...hydrated, { ...tetrisTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(tetrisMigrationKey, "true");
      const jigsawExplorerMigrationKey = "earlyFinisherJigsawExplorerAdded";
      const hasJigsawExplorer = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.jigsawexplorer.com/");
      if (!localStorage.getItem(jigsawExplorerMigrationKey) && !hasJigsawExplorer) {
        hydrated = [...hydrated, { ...jigsawExplorerTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(jigsawExplorerMigrationKey, "true");
      const mecabricksMigrationKey = "earlyFinisherMecabricksAdded";
      const hasMecabricks = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.mecabricks.com/");
      if (!localStorage.getItem(mecabricksMigrationKey) && !hasMecabricks) {
        hydrated = [...hydrated, { ...mecabricksTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(mecabricksMigrationKey, "true");
      const coltRunMigrationKey = "classroomLaunchpadColtRunAdded";
      const hasColtRun = hydrated.some(item => item.url.trim().toLowerCase() === COLT_RUN_URL);
      if (!localStorage.getItem(coltRunMigrationKey) && !hasColtRun) {
        hydrated = [...hydrated, { ...coltRunTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(coltRunMigrationKey, "true");
      const bandLabMigrationKey = "earlyFinisherBandLabAdded";
      const hasBandLab = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.bandlab.com/?lang=en");
      if (!localStorage.getItem(bandLabMigrationKey) && !hasBandLab) {
        hydrated = [...hydrated, { ...bandLabTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(bandLabMigrationKey, "true");
      const oneNoteMigrationKey = "earlyFinisherOneNoteAdded";
      const hasOneNote = hydrated.some(item => item.url.trim().toLowerCase() === "https://onenote.cloud.microsoft/en-us/");
      if (!localStorage.getItem(oneNoteMigrationKey) && !hasOneNote) {
        hydrated = [...hydrated, { ...oneNoteTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(oneNoteMigrationKey, "true");
      const googleDocsMigrationKey = "earlyFinisherGoogleDocsAdded";
      const hasGoogleDocs = hydrated.some(item => item.url.trim().toLowerCase() === "https://docs.google.com/document/u/0/");
      if (!localStorage.getItem(googleDocsMigrationKey) && !hasGoogleDocs) {
        hydrated = [...hydrated, { ...googleDocsTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(googleDocsMigrationKey, "true");
      const site123MigrationKey = "earlyFinisherSite123Added";
      const hasSite123 = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.site123.com/");
      if (!localStorage.getItem(site123MigrationKey) && !hasSite123) {
        hydrated = [...hydrated, { ...site123Template, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(site123MigrationKey, "true");
      const mouseAccuracyMigrationKey = "earlyFinisherMouseAccuracyAdded";
      const hasMouseAccuracy = hydrated.some(item => item.url.trim().toLowerCase() === "https://mouseaccuracy.com/");
      if (!localStorage.getItem(mouseAccuracyMigrationKey) && !hasMouseAccuracy) {
        hydrated = [...hydrated, { ...mouseAccuracyTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(mouseAccuracyMigrationKey, "true");
      const computerSkillsCourseMigrationKey = "earlyFinisherComputerSkillsCourseAdded";
      const hasComputerSkillsCourse = hydrated.some(item => item.url.trim().toLowerCase() === "https://www.wistechopen.org/basic-computer-skills-mooc#1");
      if (!localStorage.getItem(computerSkillsCourseMigrationKey) && !hasComputerSkillsCourse) {
        hydrated = [...hydrated, { ...computerSkillsCourseTemplate, id: makeId(), active: true, todayChoice: false }];
      }
      localStorage.setItem(computerSkillsCourseMigrationKey, "true");
      this.saveLinks(hydrated);
      return hydrated;
    } catch {
      this.saveLinks(defaultLinks);
      return cloneLinks(defaultLinks);
    }
  },
  saveLinks(links) {
    saveStoredJsonIfChanged(this.linksKey, links);
  },
  getPin() {
    const storedPin = localStorage.getItem(this.pinKey);
    if (!storedPin || LEGACY_DEFAULT_PINS.includes(storedPin)) {
      localStorage.setItem(this.pinKey, DEFAULT_TEACHER_PIN);
      return DEFAULT_TEACHER_PIN;
    }
    return storedPin;
  },
  setPin(pin) {
    localStorage.setItem(this.pinKey, pin);
  },
  getTheme() {
    return localStorage.getItem(this.themeKey) || "light";
  },
  setTheme(theme) {
    localStorage.setItem(this.themeKey, theme);
  },
  loadRequests() {
    const raw = localStorage.getItem(this.requestsKey);
    if (!raw) return [];
    try {
      return normalizeRequests(JSON.parse(raw));
    } catch {
      return [];
    }
  },
  saveRequests(requests) {
    saveStoredJsonIfChanged(this.requestsKey, requests);
  },
  loadThreads() {
    const raw = localStorage.getItem(this.threadsKey);
    if (!raw) return [];
    try {
      return normalizeThreads(JSON.parse(raw));
    } catch {
      return [];
    }
  },
  saveThreads(threads) {
    saveStoredJsonIfChanged(this.threadsKey, threads);
  },
  loadMutedStudents() {
    const raw = localStorage.getItem(this.mutedStudentsKey);
    if (!raw) return [];
    try {
      return normalizeMutedStudents(JSON.parse(raw));
    } catch {
      return [];
    }
  },
  saveMutedStudents(students) {
    saveStoredJsonIfChanged(this.mutedStudentsKey, students);
  },
  loadDailyLaunch() {
    const raw = localStorage.getItem(this.dailyLaunchKey);
    if (!raw) return normalizeDailyLaunch(DEFAULT_DAILY_LAUNCH);
    try {
      return normalizeDailyLaunch(JSON.parse(raw));
    } catch {
      return normalizeDailyLaunch(DEFAULT_DAILY_LAUNCH);
    }
  },
  saveDailyLaunch(launch) {
    saveStoredJsonIfChanged(this.dailyLaunchKey, normalizeDailyLaunch(launch));
  },
  loadClassTimer() {
    const raw = localStorage.getItem(this.classTimerKey);
    if (!raw) return { ...DEFAULT_CLASS_TIMER };
    try {
      return normalizeClassTimer(JSON.parse(raw));
    } catch {
      return { ...DEFAULT_CLASS_TIMER };
    }
  },
  saveClassTimer(timer) {
    saveStoredJsonIfChanged(this.classTimerKey, normalizeClassTimer(timer));
  },
  loadRandomActivitySettings() {
    const raw = localStorage.getItem(this.randomActivityKey);
    if (!raw) return { ...DEFAULT_RANDOM_ACTIVITY_SETTINGS };
    try {
      return normalizeRandomActivitySettings(JSON.parse(raw));
    } catch {
      return { ...DEFAULT_RANDOM_ACTIVITY_SETTINGS };
    }
  },
  saveRandomActivitySettings(settings) {
    saveStoredJsonIfChanged(this.randomActivityKey, normalizeRandomActivitySettings(settings));
  }
};

function normalizeAssignments(items) {
  return (Array.isArray(items) ? items : []).map(item => ({
    id: String(item && item.id || ""),
    title: String(item && item.title || ""),
    instructions: String(item && item.instructions || ""),
    grades: Array.isArray(item && item.grades) ? item.grades.map(String) : [],
    dueAt: String(item && item.dueAt || ""),
    acceptedTypes: Array.isArray(item && item.acceptedTypes) ? item.acceptedTypes.map(String) : [".pdf"],
    maxFileSizeMb: Number(item && item.maxFileSizeMb) || 10,
    allowResubmissions: item && item.allowResubmissions !== false,
    attachmentOriginalName: String(item && item.attachmentOriginalName || ""),
    attachmentExtension: String(item && item.attachmentExtension || "").toLowerCase(),
    attachmentMimeType: String(item && item.attachmentMimeType || ""),
    attachmentSize: Number(item && item.attachmentSize) || 0,
    status: String(item && item.status || "draft"),
    createdAt: String(item && item.createdAt || ""),
    updatedAt: String(item && item.updatedAt || "")
  })).filter(item => item.id && item.title);
}

function normalizeStudentSpotlights(items) {
  return (Array.isArray(items) ? items : []).map(item => ({
    spotlightRosterId: String(item?.spotlightRosterId || ""),
    id: String(item && item.id || ""),
    studentEmail: String(item && item.studentEmail || "").toLowerCase(),
    studentName: String(item && item.studentName || ""),
    displayName: String(item && item.displayName || "Student"),
    grade: String(item && item.grade || ""),
    title: String(item && item.title || ""),
    collectionName: String(item && item.collectionName || item && item.title || ""),
    folderPreviewPosition: [1, 2, 3, 4, 5].includes(Number(item && item.folderPreviewPosition))
      ? Number(item.folderPreviewPosition)
      : 0,
    description: String(item && item.description || ""),
    displayNameStyle: String(item && item.displayNameStyle || "first-last-initial"),
    projectUrl: String(item && item.projectUrl || ""),
    status: item && item.status === "hidden" ? "hidden" : "published",
    expiresAt: String(item && item.expiresAt || ""),
    likeCount: Math.max(0, Number(item && item.likeCount) || 0),
    likedByMe: Boolean(item && item.likedByMe),
    hasMedia: Boolean(item && item.hasMedia),
    hasVideo: Boolean(item && item.hasVideo),
    hasThumbnail: Boolean(item && item.hasThumbnail),
    mediaKind: String(item && item.mediaKind || ""),
    mediaOriginalName: String(item && item.mediaOriginalName || ""),
    updatedAt: String(item && item.updatedAt || "")
  })).filter(item => item.id && item.title);
}

function normalizeSubmissions(items) {
  return (Array.isArray(items) ? items : []).map(item => ({
    id: String(item && item.id || ""),
    assignmentId: String(item && item.assignmentId || ""),
    studentEmail: String(item && item.studentEmail || ""),
    studentName: String(item && item.studentName || ""),
    grade: String(item && item.grade || ""),
    originalName: String(item && item.originalName || ""),
    submissionType: item && item.submissionType === "link" ? "link" : "file",
    projectTitle: String(item && item.projectTitle || ""),
    projectUrl: String(item && item.projectUrl || ""),
    extension: String(item && item.extension || "").toLowerCase(),
    mimeType: String(item && item.mimeType || ""),
    size: Number(item && item.size) || 0,
    note: String(item && item.note || ""),
    status: String(item && item.status || "submitted"),
    feedback: String(item && item.feedback || ""),
    submittedAt: String(item && item.submittedAt || ""),
    updatedAt: String(item && item.updatedAt || "")
  })).filter(item => item.id && item.assignmentId);
}

function normalizeClassroomPassPayload(payload) {
  const source = payload && typeof payload === "object" ? payload : {};
  const normalizePass = pass => ({
    id: String(pass && pass.id || ""),
    studentEmail: String(pass && pass.studentEmail || ""),
    studentName: String(pass && pass.studentName || ""),
    grade: String(pass && pass.grade || ""),
    destination: String(pass && pass.destination || "Other Approved Reason"),
    outAt: String(pass && pass.outAt || ""),
    returnedAt: String(pass && pass.returnedAt || ""),
    status: String(pass && pass.status || "out"),
    returnedBy: String(pass && pass.returnedBy || "")
  });
  const passes = (Array.isArray(source.passes) ? source.passes : []).map(normalizePass).filter(pass => pass.id);
  const activePass = source.activePass ? normalizePass(source.activePass) : passes.find(pass => pass.status === "out") || null;
  return {
    config: {
      enabled: !source.config || source.config.enabled !== false,
      maxActive: Math.max(1, Math.min(10, Number(source.config && source.config.maxActive) || 1)),
      updatedAt: String(source.config && source.config.updatedAt || "")
    },
    destinations: Array.isArray(source.destinations) && source.destinations.length
      ? source.destinations.map(String)
      : [...CLASSROOM_PASS_DESTINATIONS],
    activeCount: Math.max(0, Number(source.activeCount) || 0),
    activePass,
    passes,
    canStart: Boolean(source.canStart)
  };
}

let links = store.loadLinks();
let websiteRequests = store.loadRequests();
let classThreads = store.loadThreads();
let mutedStudents = store.loadMutedStudents();
let pendingModeration = [];
let moderationQueue = [];
let recentlyModerated = [];
let dailyLaunch = store.loadDailyLaunch();
let classTimer = store.loadClassTimer();
let randomActivitySettings = store.loadRandomActivitySettings();
let screen = { name: isDirectColtRunPath() ? "coltRun" : "home" };
let modal = null;
let theme = store.getTheme();
let homeNavigationCollapsed = (() => {
  try {
    return localStorage.getItem(HOME_NAVIGATION_COLLAPSED_KEY) === "true";
  } catch {
    return false;
  }
})();
let homeNavigationMobileOpen = false;
let homeNavigationActive = "home-top";
let clockTimer = null;
let classTimerClock = null;
let sharedSyncTimer = null;
let sharedSyncStarted = false;
let activeSharedStateRequest = null;
let sharedSyncFailures = 0;
let authChangeVersion = 0;
let classroomPassLoads = 0;

function changeAuthSession(session) {
  authChangeVersion++;
  activeSharedStateRequest?.abort();
  authSession = session;
  sharedSyncFailures = 0;
}

function sharedSyncInterval() {
  const liveScreen = ["dashboard", "coltCorner", "thread", "messages", "assignments", "studentSpotlights"].includes(screen.name);
  if (classTimer.status === "running" || classTimer.status === "paused" || liveScreen) return 4000;
  return isSignedIn() ? 10000 : 20000;
}

function scheduleSharedSync(soon = false) {
  window.clearTimeout(sharedSyncTimer);
  sharedSyncTimer = null;
  if (!sharedSyncStarted || document.hidden || activeSharedStateRequest) return;
  // Recover a missing first snapshot quickly, even on the slower guest homepage cadence.
  const base = resolveInitialSharedState ? 3000 : sharedSyncInterval();
  const failures = Math.max(0, sharedSyncFailures - (resolveInitialSharedState ? 1 : 0));
  const delay = soon && !sharedSyncFailures ? 1000 : Math.min(60000, base * (2 ** failures));
  sharedSyncTimer = window.setTimeout(() => {
    if (!document.hidden && !activeSharedStateRequest) loadSharedState(true);
  }, delay * (0.8 + Math.random() * 0.4));
}

function refreshVisibleClassroomPass() {
  const relevant = screen.name === "classroomPass" || (screen.name === "dashboard" && dashboardSection === "passes");
  if (!document.hidden && relevant && classroomPassLoads === 0) return loadClassroomPassData(true);
}

document.addEventListener("visibilitychange", () => {
  scheduleSharedSync(true);
  if (!document.hidden) refreshVisibleClassroomPass();
});
let randomActivity = null;
let coltRunGame = null;
let authConfig = { studentEmailDomain: "scscolts.org", studentLoginConfigured: false, teacherConfigured: false };
let authSession = { authenticated: false, role: "guest", name: "", email: "", grade: "", avatarUrl: "" };
let homeSceneSessionReady = !sharedBackend.enabled;
let approvedStudents = [];
let postingBlocked = false;
let authMessage = "";
let accountPasswordMessage = "";
let profileAvatarMessage = "";
let directMessages = [];
const directMessagePopupSeen = new Map();
let directMessagePopupAccount = "";
let directMessagePopupUntil = 0;
let directMessagePopupTimer = null;
let selectedMessageStudentEmail = "";
let directMessageStatus = "";
let teacherMessageSearch = "";
let teacherMessageGrade = "all";
let teacherMessageHistoryFilter = "messaged";
let teacherMessagePage = 0;
const teacherMessageDrafts = new Map();
let activationCodeResults = [];
let assignments = [];
let submissions = [];
let studentSpotlights = [];
let hideTeacherSpotlightLikes = true;
let spotlightGradeFilter = "all";
let spotlightCollectionFilter = "";
let spotlightSearchQuery = "";
let spotlightFolderSearchQuery = "";
let spotlightDashboardSearchQuery = "";
let categorySearchQuery = "";
let spotlightEditorId = "";
let spotlightStatusMessage = "";
let selectedAssignmentId = "";
let selectedSubmissionId = "";
let assignmentView = "todo";
let dashboardSubmissionSearch = "";
let dashboardAssignmentFilter = "all";
let dashboardGradeFilter = "all";
let dashboardSubmissionStatus = "all";
let assignmentEditorId = "";
let replacingAssignmentId = "";
let submissionMethod = "file";
let studentPreviewObjectUrl = "";
let dashboardGradebookGrade = "4";
let dashboardGradebookAssignment = "all";
let dashboardGradebookSearch = "";
let teacherColtCornerGrade = "4";
let coltCornerTopicPage = 1;
const threadReplyPages = new Map();
const THREAD_REPLIES_PER_PAGE = 15;
const COLT_CORNER_TOPICS_PER_PAGE = 15;
let teacherDailyLaunchGrade = "4";
let classroomPassData = {
  config: { enabled: true, maxActive: 1, updatedAt: "" },
  destinations: [...CLASSROOM_PASS_DESTINATIONS],
  activeCount: 0,
  activePass: null,
  passes: [],
  canStart: false
};
let classroomPassDestination = "";
let classroomPassMessage = "";
let classroomPassSearch = "";
let classroomPassGradeFilter = "all";
let classroomPassDestinationFilter = "all";
let classroomPassStatusFilter = "all";
let classroomPassDateFilter = classroomPassDateKey(new Date());
let classroomPassClock = 0;
let classroomPassRefreshTimer = 0;
let approvedLinksReady = !sharedBackend.enabled;
const dashboardSections = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "messages", label: "Student Messages", navLabel: "Messages", icon: "✉" },
  { id: "passes", label: "Classroom Pass Log", navLabel: "Classroom Pass", icon: "→" },
  { id: "students", label: "Students & Access", icon: "♙" },
  { id: "tools", label: "Classroom Tools", icon: "◷" },
  { id: "corner", label: "Colt Corner", icon: "✦" },
  { id: "requests", label: "Launchpad Feedback", icon: "✉" },
  { id: "websites", label: "Manage Websites", icon: "▦" },
  { id: "settings", label: "Settings", icon: "⚙" }
];
dashboardSections.splice(6, 0, { id: "spotlights", label: "Student Spotlights", icon: "&#9733;" });
dashboardSections.splice(4, 0, { id: "registered", label: "Registered Students", icon: "&#10003;" });
const savedDashboardSection = sessionStorage.getItem("teacherDashboardSection") || "overview";
let dashboardSection = dashboardSections.some(section => section.id === savedDashboardSection) ? savedDashboardSection : "overview";
let dashboardStudentSearch = "";
let registeredStudentSearch = "";
let teacherPasswordStudentEmail = "";
let teacherPasswordMessage = "";
let bulkPasswordResetResult = null;
let dashboardLinkSearch = "";
let dashboardLinkCategory = "all";
let dashboardLinkStatus = "all";
let dashboardLinkPage = 1;
const DASHBOARD_LINKS_PER_PAGE = 15;
const app = document.getElementById("app");

function isSignedIn() {
  return Boolean(authSession && authSession.authenticated);
}

function normalizeModerationItems(items) {
  return (Array.isArray(items) ? items : []).map(item => ({
    id: String(item && item.id || ""),
    type: item && item.type === "reply" ? "reply" : "topic",
    threadId: String(item && item.threadId || ""),
    studentName: String(item && item.studentName || ""),
    grade: String(item && item.grade || ""),
    audienceGrade: String(item && item.audienceGrade || ""),
    title: String(item && item.title || ""),
    message: String(item && item.message || ""),
    submittedAt: String(item && item.submittedAt || ""),
    moderationStatus: String(item && item.moderationStatus || ""),
    moderationReasons: (Array.isArray(item && item.moderationReasons) ? item.moderationReasons : []).map(reason => ({
      code: String(reason && reason.code || ""),
      label: String(reason && reason.label || "")
    })),
    moderatedAt: String(item && item.moderatedAt || ""),
    moderatedBy: String(item && item.moderatedBy || "")
  })).filter(item => item.id);
}

function normalizePendingModeration(items) {
  return (Array.isArray(items) ? items : []).map(item => ({
    id: String(item && item.id || ""),
    type: item && item.type === "reply" ? "reply" : "topic",
    title: String(item && item.title || ""),
    submittedAt: String(item && item.submittedAt || "")
  })).filter(item => item.id);
}

function normalizeDirectMessages(entries) {
  return (Array.isArray(entries) ? entries : []).map(item => ({
    id: String(item && item.id || ""),
    studentEmail: String(item && item.studentEmail || "").toLowerCase(),
    studentName: String(item && item.studentName || "Student"),
    grade: String(item && item.grade || ""),
    senderRole: item && item.senderRole === "student" ? "student" : "teacher",
    message: String(item && item.message || ""),
    createdAt: String(item && item.createdAt || ""),
    readByTeacher: Boolean(item && item.readByTeacher),
    noReplyNeeded: item?.senderRole === "student" && item.noReplyNeeded === true,
    readByStudent: Boolean(item && item.readByStudent)
  })).filter(item => item.id && item.studentEmail && item.message);
}

function unreadDirectMessageCount(role = authSession.role, studentEmail = authSession.email) {
  const email = String(studentEmail || "").toLowerCase();
  return directMessages.filter(message => (
    role === "teacher"
      ? (!email || message.studentEmail === email) && message.senderRole === "student" && !message.readByTeacher
      : message.studentEmail === email && message.senderRole === "teacher" && !message.readByStudent
  )).length;
}

function coltCornerSeenTopicsStorageKey() {
  if (isTeacher()) return `${COLT_CORNER_SEEN_TOPICS_KEY}:teacher`;
  const email = String(authSession.email || "").trim().toLowerCase();
  return email ? `${COLT_CORNER_SEEN_TOPICS_KEY}:${email}` : "";
}

function loadSeenColtCornerTopicIds() {
  const key = coltCornerSeenTopicsStorageKey();
  if (!key) return new Set();
  try {
    const ids = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(Array.isArray(ids) ? ids.map(String).filter(Boolean) : []);
  } catch {
    return new Set();
  }
}

function unreadColtCornerTopics() {
  if (!isSignedIn()) return [];
  const seen = loadSeenColtCornerTopicIds();
  if (isTeacher()) {
    return classThreads.filter(thread => (
      thread.id
      && String(thread.grade || "").toLowerCase() !== "teacher"
      && !seen.has(String(thread.id))
    ));
  }
  if (!isApprovedStudent()) return [];
  const grade = String(authSession.grade || "");
  return classThreads.filter(thread => (
    thread.id
    && coltCornerAudienceGrade(thread) === grade
    && !seen.has(String(thread.id))
  ));
}

function openNewColtCornerTopic() {
  if (!isSignedIn()) return setScreen({ name: "login" });
  const newest = unreadColtCornerTopics().sort((a, b) => (
    (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0)
  ))[0];
  if (!newest) return setScreen({ name: "coltCorner" });
  if (isTeacher()) teacherColtCornerGrade = coltCornerAudienceGrade(newest);
  setScreen({ name: "thread", id: newest.id });
}

let cornerGradeReadStatus = "";

function markColtCornerGradeRead(grade) {
  if (!isTeacher() || !["4", "5", "6", "7"].includes(grade)) return false;
  const read = loadTeacherCornerReadActivity();
  const seen = loadSeenColtCornerTopicIds();
  classThreads.filter(thread => coltCornerAudienceGrade(thread) === grade).forEach(thread => {
    read[thread.id] = teacherCornerActivity(thread);
    seen.add(String(thread.id));
  });
  try {
    const key = coltCornerSeenTopicsStorageKey();
    localStorage.setItem(`${key}:activity`, JSON.stringify(read));
    localStorage.setItem(key, JSON.stringify([...seen].slice(-500)));
    return true;
  } catch { return false; }
}

function loadTeacherCornerReadActivity() {
  try {
    const value = JSON.parse(localStorage.getItem(`${coltCornerSeenTopicsStorageKey()}:activity`) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

function teacherCornerActivity(thread) {
  return [thread, ...getThreadReplies(thread)].filter(post => String(post.grade || "").toLowerCase() !== "teacher")
    .map(post => `${post === thread ? "topic" : "reply"}:${post.id}`);
}

function teacherCornerUnreadCount(thread, read = loadTeacherCornerReadActivity()) {
  if (!isTeacher()) return 0;
  const seen = new Set(Array.isArray(read[thread.id]) ? read[thread.id] : []);
  // Preserve the older topic-only read marker; replies are tracked separately.
  if (loadSeenColtCornerTopicIds().has(String(thread.id))) seen.add(`topic:${thread.id}`);
  return teacherCornerActivity(thread).filter(id => !seen.has(id)).length;
}

function markVisibleColtCornerTopicsSeen() {
  if (!isSignedIn()) return;
  const key = coltCornerSeenTopicsStorageKey();
  if (!key) return;
  if (isTeacher()) {
    // Browsing a grade must not dismiss activity in unopened topics.
    if (screen.name !== "thread") return;
    const thread = classThreads.find(item => item.id === screen.id);
    if (!thread) return;
    const read = loadTeacherCornerReadActivity();
    const page = threadReplyPageData(thread);
    read[thread.id] = [...new Set([...(Array.isArray(read[thread.id]) ? read[thread.id] : []), ...teacherCornerActivity({ ...thread, replies: page.visible })])];
    const liveIds = new Set(classThreads.map(item => String(item.id)));
    try {
      localStorage.setItem(`${key}:activity`, JSON.stringify(Object.fromEntries(Object.entries(read).filter(([id]) => liveIds.has(id)))));
      const seen = loadSeenColtCornerTopicIds();
      seen.add(String(thread.id));
      localStorage.setItem(key, JSON.stringify([...seen].slice(-500)));
    } catch { /* Notifications must never prevent opening a conversation. */ }
    return;
  }
  const seen = loadSeenColtCornerTopicIds();
  const grade = String(authSession.grade || "");
  classThreads.forEach(thread => {
    const visible = screen.name === "thread"
      ? thread.id === screen.id && (isTeacher() || coltCornerAudienceGrade(thread) === grade)
      : coltCornerAudienceGrade(thread) === (isTeacher() ? teacherColtCornerGrade : grade);
    if (thread.id && visible) seen.add(String(thread.id));
  });
  try {
    localStorage.setItem(key, JSON.stringify([...seen].slice(-500)));
  } catch {
    // The notification remains non-blocking if browser storage is unavailable.
  }
}

function isTeacher() {
  return isSignedIn() && authSession.role === "teacher";
}

function isApprovedStudent() {
  return isSignedIn() && authSession.role === "student";
}

function forumRoleLabel(grade = authSession.grade) {
  const value = String(grade || "").trim();
  return value.toLowerCase() === "teacher" ? "Teacher" : `Grade ${value}`;
}

function forumInitials(name) {
  const parts = String(name || "Student").trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map(part => part.charAt(0)).join("").toUpperCase() || "S";
}

function formatStudentFirstLast(name) {
  const value = String(name || "").trim().replace(/\s+/g, " ");
  if (!value) return "Name not added";
  if (value.includes(",")) {
    const [lastName, ...firstNameParts] = value.split(",");
    const firstName = firstNameParts.join(",").trim();
    return firstName && lastName.trim() ? `${firstName}, ${lastName.trim()}` : value;
  }
  const parts = value.split(" ");
  if (parts.length < 2) return value;
  const lastName = parts.pop();
  return `${parts.join(" ")}, ${lastName}`;
}

const PROFILE_FRAMES = [
  ["blue-fire", "Blue Fire", "Electric blue and cyan flames"],
  ["regular-fire", "Regular Fire", "Orange, red and golden flames"],
  ["rainbow-fire", "Rainbow Fire", "Bright multicolored flames"],
  ["capybara-springs","Capybara Springs","Bamboo, orange blossoms & a capybara"],
  ["lavender-cottage","Lavender Cottage","Lavender sprigs & purple ribbons"],
  ["sunflower-meadow","Sunflower Meadow","Golden petals & meadow leaves"],
  ["ninja-dojo","Ninja Dojo","Crimson lacquer & silver crests"],
  ["enchanted-mushrooms","Enchanted Mushrooms","Tiny mushrooms & glowing moss"],
  ["polar-penguins","Polar Penguins","Icy crystals & playful penguins"],
  ["royal-peacock","Royal Peacock","Jewel feathers & golden filigree"],
  ["dragon-treasure","Dragon Treasure","Ruby scales & a dragon crest"],
  ["patriotic-pride","Patriotic Pride","Stars, ribbons & a golden eagle"],
  ["angelic-peace","Angelic Peace","Ivory feathers, pearls & a cross"],
  ["highland-haven","Highland Haven","Copper knots, heather & a Highland cow"],
  ["dumpling-delight","Dumpling Delight","Pastel dumplings & bamboo"],
  ["prehistoric-jungle","Prehistoric Jungle","Fern leaves & a friendly dinosaur"],
  ["mermaid-lagoon","Mermaid Lagoon","Pearls, shells & turquoise coral"],
  ["frontier-sunset","Frontier Sunset","Tooled leather, rope & turquoise"],
  ["strawberry-picnic","Strawberry Picnic","Red berries & delicate blossoms"],
  ["none", "No Frame", "Keep it classic"], ["colt", "Colt Pride", "Crimson & silver"],
  ["neon", "Neon Circuit", "Electric teal"], ["stars", "Star Voyager", "A little cosmic magic"],
  ["flame", "Phoenix Flame", "Bring the spark"], ["pixel", "Pixel Quest", "Level up your look"],
  ["pumpkin", "Pumpkin Patch", "Friendly fall spirit"],
  ["ocean", "Ocean Pearl", "Aqua waves & ivory pearls"],
  ["laurel", "Royal Laurel", "Navy enamel & golden leaves"],
  ["sakura", "Sakura Bloom", "Pink blossoms & rose gold"],
  ["grove", "Enchanted Forest", "Emerald vines & firefly gems"],
  ["storm", "Storm Crystal", "Sapphire gems & silver lightning"],
  ["clockwork", "Clockwork Brass", "Antique gears & copper"],
  ["moon-garden", "Moonlit Garden", "Silver moon & violet leaves"],
  ["silver-rope", "Silver Rope", "Woven silver & charcoal"],
  ["emerald-jewel", "Emerald Jewel", "Green gemstones & gold trim"],
  ["anime-crest", "Anime Ninja", "Crimson crest & manga sparks"],
  ["faith-glass", "Light of Faith", "Stained glass & golden cross"],
  ["solar-crown", "Solar Crown", "Golden sun rays"],
  ["lunar-orbit", "Lunar Orbit", "Saturn rings & distant stars"],
  ["ice-bloom", "Ice Bloom", "Frost blue snowflakes"],
  ["honeycomb", "Honeycomb", "Amber hexagons & honey"],
  ["music-mix", "Music Mix", "Violet notes & rhythm"],
  ["art-splash", "Art Splash", "Bright paint splashes"],
  ["dragon-scale", "Dragon Scale", "Ruby scales & gold"],
  ["butterfly", "Butterfly Garden", "Lavender wings"],
  ["rainbow-arc", "Rainbow Arc", "Colorful skies & clouds"],
  ["ocean-anchor", "Harbor Blue", "Navy rope & silver anchor"],
  ["mardi-gras", "Mardi Gras", "Purple, green & gold"],
  ["robot-tech", "Robot Tech", "Steel bolts & electric blue"],
  ["book-club", "Book Club", "Golden pages & burgundy"],
  ["sport-star", "Sport Star", "Stadium stripes & trophy"]
];
PROFILE_FRAMES.sort(([a, nameA], [b, nameB]) => a === 'none' ? -1 : b === 'none' ? 1 : nameA.localeCompare(nameB, 'en', { sensitivity: 'base' }));
function normalizeProfileFrame(value) { return PROFILE_FRAMES.some(([id]) => id === value) ? value : "none"; }
function profileFrameArt(frame) {
  const newArt = newProfileFrameArt(frame);
  if (newArt) return newArt;
  const pearls = Array.from({ length: 12 }, (_, i) => {
    const angle = i * Math.PI / 6;
    return `<circle cx="${50 + 44 * Math.cos(angle)}" cy="${50 + 44 * Math.sin(angle)}" r="3" fill="#fff7e6" stroke="#68b9be" stroke-width=".8"/>`;
  }).join("");
  const leaves = (fill, stroke) => Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 28 - 126} 50 50)"><path d="M50 6Q37 0 40 12Q46 15 50 6ZM50 6Q63 0 60 12Q54 15 50 6Z" fill="${fill}" stroke="${stroke}" stroke-width=".7"/></g>`).join("");
  const blossoms = [[16, 17], [85, 23], [49, 92]].map(([x, y]) => `<g transform="translate(${x} ${y})">${Array.from({ length: 5 }, (_, i) => `<ellipse cx="0" cy="-4" rx="3" ry="4.5" transform="rotate(${i * 72})" fill="#ffc5df" stroke="#c55d92" stroke-width=".7"/>`).join("")}<circle r="2" fill="#ffe5a4"/></g>`).join("");
  const extra = {
    'silver-rope': '<circle cx="50" cy="50" r="44" fill="none" stroke="#46515e" stroke-width="6"/><circle cx="50" cy="50" r="44" fill="none" stroke="#e2edf7" stroke-width="5" stroke-dasharray="3 3"/><circle cx="50" cy="50" r="40" fill="none" stroke="#a6b5c6" stroke-width="1"/>',
    'emerald-jewel': '<circle cx="50" cy="50" r="44" fill="none" stroke="#efd391" stroke-width="2"/>' + [0,90,180,270].map(a=>`<g transform="rotate(${a} 50 50)"><path d="m50 1 6 7-6 8-6-8Z" fill="#29b587" stroke="#efd391" stroke-width="1.5"/><path d="M50 1v15m-6-8h12" stroke="#b1f5d8" stroke-width=".7"/></g>`).join(''),
    storm: '<circle cx="50" cy="50" r="44" fill="none" stroke="#c3eaff" stroke-width="1.5"/>' + [0,90,180,270].map(a => `<g transform="rotate(${a} 50 50)"><path d="M50 1 56 9 50 17 44 9Z" fill="#398fea" stroke="#c3eaff"/><path d="M50 1v16m-6-8h12" stroke="#a1d9ff" stroke-width=".7"/></g>`).join(''),
    clockwork: '<circle cx="50" cy="50" r="44" fill="none" stroke="#e5bd72" stroke-width="2"/>' + [0,120,240].map(a => `<g transform="rotate(${a} 50 50) translate(50 8)"><circle r="7" fill="#55321e" stroke="#e5bd72" stroke-width="2"/>${Array.from({length:8},(_,i)=>`<path d="M-1-9h2v4h-2Z" transform="rotate(${i*45})" fill="#e5bd72"/>`).join('')}<circle r="2" fill="#e5bd72"/></g>`).join(''),
    'moon-garden': leaves('#b6a0db','#756293') + '<path d="M56 1a9 9 0 1 0 0 16A9 9 0 0 1 56 1Z" fill="#f1edff" stroke="#b7aad8"/><path d="m50 83 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#f1edff"/>',
    ocean: `<circle cx="50" cy="50" r="44" fill="none" stroke="#9af9ec" stroke-width="1.5"/>${pearls}<path d="M38 92q3-16 12-8 9-8 12 8l-12 5Z" fill="#ffeccf" stroke="#6db8bd"/><path d="m50 96-6-9m6 9v-11m0 11 6-9" stroke="#cba980" fill="none"/>`,
    laurel: leaves("#f6d780", "#9d742b") + '<path d="m44 91 6-7 6 7-6 7Z" fill="#82bfff" stroke="#ffdf8e" stroke-width="2"/>',
    sakura: '<circle cx="50" cy="50" r="44" fill="none" stroke="#efb9a6" stroke-width="2"/>' + blossoms,
    grove: leaves("#77bc78", "#24593f") + '<g fill="#fff3aa" stroke="#699452"><circle cx="8" cy="49" r="3"/><circle cx="92" cy="49" r="3"/><path d="m45 91 5-8 5 8-5 7Z"/></g>'
  };
  if (extra[frame]) return `<svg class="profile-frame-art" viewBox="0 0 100 100" aria-hidden="true">${extra[frame]}</svg>`;
  const art = {
    colt: '<path d="M42 83v8a8 8 0 0 0 16 0v-8h-5v8a3 3 0 0 1-6 0v-8Z" fill="#eef3fa" stroke="#687888"/><path d="m8 43 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Zm84 0 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#eef3fa"/>',
    neon: '<g fill="none" stroke="#7ffff1" stroke-width="3"><path d="M4 37V22l17-17h15M64 5h15l17 17v15M96 64v14L80 95H64M36 95H20L4 79V64"/><path d="M8 29h8m68 42h8"/></g><g fill="#c6fff8"><circle cx="36" cy="5" r="3"/><circle cx="64" cy="95" r="3"/></g>',
    stars: '<g fill="#ffe7a3" stroke="#b88c46" stroke-width=".6"><path d="m20 7 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Zm66 57 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1ZM61 1l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/></g><path d="M9 69c-5 11 5 20 14 15-9 0-12-8-9-14Z" fill="#ffe7a3"/>',
    flame: '<path d="M14 74C-1 61 3 47 10 39c-1 11 8 12 7 22 7-10 0-18 4-22 6 16 8 26-7 35ZM86 74c15-13 11-27 4-35 1 11-8 12-7 22-7-10 0-18-4-22-6 16-8 26 7 35Z" fill="#ff9b28" stroke="#ffd980"/><path d="M39 91c0-8 9-9 9-20 12 11 16 22 2 27-5 1-9-2-11-7Z" fill="#ffbc45"/><path d="M47 91l4-8c7 8 2 13-1 13Z" fill="#fff2b3"/>',
    pixel: '<path d="M4 32V16h12V4h16M68 4h16v12h12v16M96 68v16H84v12H68M32 96H16V84H4V68" fill="none" stroke="#a8ff75" stroke-width="6"/><path d="M38 85h24v12H38Z" fill="#243455" stroke="#a8ff75" stroke-width="2"/><path d="M43 88v6m-3-3h6m9-2h3m-3 4h3" stroke="#a8ff75" stroke-width="2"/>',
    pumpkin: '<path d="M50 83v-7l5-3" fill="none" stroke="#9be36c" stroke-width="3"/><ellipse cx="50" cy="90" rx="15" ry="10" fill="#ff9d32" stroke="#bc4e15"/><path d="M46 81c-5 7-5 12 0 18m8-18c5 7 5 12 0 18" fill="none" stroke="#dc691b"/><path d="m43 88 3-3 2 3m5 0 2-3 3 3m-12 5q5 4 10-1" fill="none" stroke="#5b2c19" stroke-width="2"/><path d="M7 32q-5-13 8-17-2 12-8 17M89 27q14-9 5-17-9 5-5 17" fill="#a8ca63"/>'
  };
  return art[frame] ? `<svg class="profile-frame-art" viewBox="0 0 100 100" aria-hidden="true">${art[frame]}</svg>` : "";
}
function newProfileFrameArt(frame) {
  if (["blue-fire","rainbow-fire"].includes(frame)) return `<img class="profile-frame-raster" src="assets/scene-frame-${frame}.png" alt="" aria-hidden="true" loading="lazy">`;
  if (frame === "regular-fire") return '<img class="profile-frame-raster" src="assets/profile-frame-regular-fire-ornate.png" alt="" aria-hidden="true" loading="lazy">';
  const illustratedFrames = ["anime-crest","faith-glass","dragon-scale","solar-crown","lunar-orbit","ice-bloom","honeycomb","music-mix","art-splash","butterfly","rainbow-arc","ocean-anchor","mardi-gras","robot-tech","book-club","sport-star"];
  illustratedFrames.push(...["patriotic-pride","angelic-peace","highland-haven","dumpling-delight","prehistoric-jungle","mermaid-lagoon","frontier-sunset","strawberry-picnic"]);
  illustratedFrames.push(...["capybara-springs","lavender-cottage","sunflower-meadow","ninja-dojo","enchanted-mushrooms","polar-penguins","royal-peacock","dragon-treasure"]);
  return illustratedFrames.includes(frame)
    ? `<img class="profile-frame-raster" src="assets/profile-frame-${frame}-ornate.png" alt="" aria-hidden="true" loading="lazy">`
    : '';
}
function renderForumAvatar(name, avatarUrl, extraClass = "", profileFrame = "none") {
  const safeUrl = normalizeProfileAvatarUrl(avatarUrl);
  const avatar = safeUrl
    ? `<img class="forum-avatar ${extraClass}" src="${escapeHtml(safeUrl)}" alt="${escapeHtml(`${name || "Student"}'s profile picture`)}">`
    : `<span class="forum-avatar forum-avatar-initials ${extraClass}" aria-label="${escapeHtml(`${name || "Student"}'s profile picture`)}">${escapeHtml(forumInitials(name))}</span>`;
  const frame = normalizeProfileFrame(profileFrame);
  return `<span class="profile-frame frame-${frame} ${extraClass}">${avatar}${profileFrameArt(frame)}</span>`;
}

function renderForumAuthor(post, label = "Member") {
  return `
    <aside class="forum-post-author ${window.ProfileBanners.normalize(post.profileBanner) !== 'none' ? 'has-profile-banner' : ''}">
      ${window.ProfileBanners.cover(post.profileBanner)}
      ${renderForumAvatar(post.studentName, post.avatarUrl, "", post.profileFrame)}
      ${window.ProfileNameStyles.render(post.studentName || "Student", post.nameStyle)}
      <span>${escapeHtml(forumRoleLabel(post.grade))}</span>
      <small>${escapeHtml(label)}</small>
      <button type="button" class="forum-back-to-top" data-action="threadBackToTop">Back to top</button>
    </aside>
  `;
}

function renderForumProfileEditor(compact = false) {
  if (!isSignedIn()) return "";
  return `
    ${compact ? '<details class="forum-profile-menu"><summary><svg class="profile-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-3a7 7 0 0 1 14 0v3M19 2v6M16 5h6"/></svg><span class="profile-menu-label"><strong>Edit Profile</strong><small>Picture · Banner · Frame</small></span><svg class="profile-menu-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 9 7 7 7-7"/></svg></summary>' : ''}
    <section class="forum-profile-editor ${compact ? "is-compact" : ""}" aria-labelledby="forumProfileHeading">
      ${window.ProfileBanners.cover(authSession.profileBanner)}
      <div id="profileFramePreview">${renderForumAvatar(authSession.name, authSession.avatarUrl, "forum-profile-preview", authSession.profileFrame)}</div>
      <div class="forum-profile-copy">
        <span class="feature-kicker">Colt Corner Profile</span>
        <h3 id="forumProfileHeading">Make it yours</h3>
        ${window.ProfileNameStyles.render(authSession.name || "Your profile", authSession.nameStyle)}
        <p>Choose a school-appropriate JPG, PNG, or WebP image. It will be cropped to a square for the forum.</p>
      </div>
      <div class="forum-profile-actions">
        <button type="button" class="outline-btn" id="changeProfileBanner">Change banner</button>
        <button type="button" class="outline-btn" id="changeNameStyle">Name style</button>
        <label class="primary-btn forum-profile-choose" for="forumProfileImage">${authSession.avatarUrl ? "Change Picture" : "Choose Picture"}</label>
        <input id="forumProfileImage" type="file" accept="image/jpeg,image/png,image/webp" hidden>
        ${authSession.avatarUrl ? '<button type="button" class="outline-btn" id="removeForumProfileImage">Remove</button>' : ""}
      </div>
      <fieldset class="profile-frame-picker"><legend>Choose your frame</legend>
        <p>Your picture. Your style. Preview a frame, then save it to your account.</p>
        <div class="profile-frame-options">${PROFILE_FRAMES.map(([id, label, description]) => `<button type="button" class="profile-frame-option" data-profile-frame="${id}" aria-pressed="${normalizeProfileFrame(authSession.profileFrame) === id}">${renderForumAvatar(authSession.name, authSession.avatarUrl, "frame-choice-avatar", id)}<strong>${label}</strong><small>${description}</small></button>`).join("")}</div>
        <div class="profile-frame-save"><span id="profileFrameSelection" aria-live="polite">${PROFILE_FRAMES.find(([id]) => id === normalizeProfileFrame(authSession.profileFrame))[1]} selected</span><button type="button" class="primary-btn" id="saveProfileFrame" disabled>Save Profile</button></div>
      </fieldset>
      <p id="forumProfileStatus" class="request-message ${profileAvatarMessage ? "success" : ""}" aria-live="polite">${escapeHtml(profileAvatarMessage)}</p>
    </section>
    ${compact ? '</details>' : ''}
  `;
}
function hasSharedData() {
  const launchHasSharedData = CLASSROOM_GRADES.some(grade => dailyLaunchRecord(grade).message !== DEFAULT_DAILY_LAUNCH.message);
  return classThreads.length > 0
    || mutedStudents.length > 0
    || websiteRequests.length > 0
    || launchHasSharedData
    || classTimer.status !== DEFAULT_CLASS_TIMER.status
    || classTimer.title !== DEFAULT_CLASS_TIMER.title
    || classTimer.durationSeconds !== DEFAULT_CLASS_TIMER.durationSeconds
    || randomActivitySettings.locked !== DEFAULT_RANDOM_ACTIVITY_SETTINGS.locked;
}

function isEditingForm() {
  // Pickers edit drafts outside a <form>; a focused card is still editing.
  // Keep background shared-state refreshes from interrupting any open dialog.
  if (document.querySelector("dialog[open]")) return true;
  const active = document.activeElement;
  return Boolean(active && active.closest && active.closest("form"));
}

// Compare against storage directly to respect edits made in other tabs.
function saveStoredJsonIfChanged(key, value) {
  const serialized = JSON.stringify(value);
  if (localStorage.getItem(key) !== serialized) localStorage.setItem(key, serialized);
}

function sharedSnapshot(includeTimer = true, includeActivity = true) {
  return JSON.stringify({
    links,
    classThreads,
    directMessages: includeActivity ? directMessages : undefined,
    mutedStudents,
    websiteRequests,
    assignments: includeActivity ? assignments : undefined,
    submissions: includeActivity ? submissions : undefined,
    studentSpotlights,
    dailyLaunch,
    classTimer: includeTimer ? classTimer : undefined,
    randomActivitySettings,
    pendingModeration,
    moderationQueue,
    recentlyModerated
  });
}

async function loadSharedState(shouldRender = true) {
  if (!sharedBackend.enabled) return;
  const before = sharedSnapshot();
  const beforeWithoutTimer = sharedSnapshot(false);
  const beforeWithoutActivity = sharedSnapshot(false, false);
  const beforeAuth = JSON.stringify(authSession);
  const beforeBackground = JSON.stringify(authSession.homeBackground || null);
  const beforePostingBlocked = postingBlocked;
  activeSharedStateRequest?.abort();
  const request = new AbortController();
  activeSharedStateRequest = request;
  const deadline = window.setTimeout(() => request.abort("timeout"), 15000);
  try {
    const state = await sharedBackend.loadState(request.signal);
    if (request.signal.aborted) return;
    if (!state?.auth) throw new Error("Shared state unavailable");
    authSession = state.auth;
    postingBlocked = Boolean(state && state.postingBlocked);
    const incomingThreads = normalizeThreads(state && state.threads);
    const incomingDirectMessages = normalizeDirectMessages(state && state.directMessages);
    const incomingMuted = normalizeMutedStudents(state && state.mutedStudents);
    const incomingPendingModeration = normalizePendingModeration(state && state.pendingModeration);
    const incomingModerationQueue = normalizeModerationItems(state && state.moderation && state.moderation.pending);
    const incomingRecentlyModerated = normalizeModerationItems(state && state.moderation && state.moderation.recent);
    const incomingRequests = normalizeRequests(state && state.websiteRequests);
    const incomingAssignments = normalizeAssignments(state && state.assignments);
    const incomingSubmissions = normalizeSubmissions(state && state.submissions);
    const incomingStudentSpotlights = normalizeStudentSpotlights(state && state.studentSpotlights);
    const incomingLaunch = normalizeDailyLaunch((state && state.dailyLaunch) || extractDailyLaunchFromRequests(state && state.websiteRequests));
    const incomingTimer = chooseSharedClassTimer(state && state.classTimer, extractClassTimerFromRequests(state && state.websiteRequests));
    const incomingRandomActivity = chooseSharedRandomActivitySettings(state && state.randomActivity, extractRandomActivitySettingsFromRequests(state && state.websiteRequests));
    if (state && Array.isArray(state.links)) {
      links = normalizeSharedLinks(state.links);
      store.saveLinks(links);
      approvedLinksReady = true;
    } else if (state && state.links === null && isTeacher()) {
      const migrated = await sharedBackend.saveLinks(links, request.signal);
      if (request.signal.aborted) return;
      if (migrated && Array.isArray(migrated.links)) {
        links = normalizeSharedLinks(migrated.links);
        store.saveLinks(links);
        approvedLinksReady = true;
      }
    } else if (state && state.links === null) {
      approvedLinksReady = false;
    }
    classThreads = incomingThreads;
    directMessages = incomingDirectMessages;
    mutedStudents = incomingMuted;
    pendingModeration = incomingPendingModeration;
    moderationQueue = incomingModerationQueue;
    recentlyModerated = incomingRecentlyModerated;
    websiteRequests = incomingRequests;
    assignments = incomingAssignments;
    submissions = incomingSubmissions;
    studentSpotlights = incomingStudentSpotlights;
    dailyLaunch = incomingLaunch;
    classTimer = incomingTimer;
    randomActivitySettings = incomingRandomActivity;
    if (randomActivitySettings.locked) randomActivity = null;
    store.saveThreads(classThreads);
    store.saveMutedStudents(mutedStudents);
    store.saveRequests(websiteRequests);
    store.saveDailyLaunch(dailyLaunch);
    store.saveClassTimer(classTimer);
    store.saveRandomActivitySettings(randomActivitySettings);
    const backgroundChanged = screen.name === "home" && beforeBackground !== JSON.stringify(authSession.homeBackground || null);
    if (shouldRender && (before !== sharedSnapshot() || backgroundChanged) && !isEditingForm()) {
      const timerOnly = beforeWithoutTimer === sharedSnapshot(false)
        && beforeAuth === JSON.stringify(authSession)
        && beforePostingBlocked === postingBlocked;
      const activityOnly = beforeWithoutActivity === sharedSnapshot(false, false)
        && beforeAuth === JSON.stringify(authSession)
        && beforePostingBlocked === postingBlocked;
      if (activityOnly && ["home", "category"].includes(screen.name)) {
        refreshClassTimerBadge();
        refreshDirectMessageIndicators();
      } else if (timerOnly && screen.name !== "dashboard") refreshClassTimerBadge();
      else render();
    }
    sharedSyncFailures = 0;
    if (resolveInitialSharedState) {
      resolveInitialSharedState(state);
      resolveInitialSharedState = null;
    }
    return state;
  } catch {
    if (!request.signal.aborted || request.signal.reason === "timeout") sharedSyncFailures = Math.min(6, sharedSyncFailures + 1);
  } finally {
    window.clearTimeout(deadline);
    if (activeSharedStateRequest === request) {
      activeSharedStateRequest = null;
      scheduleSharedSync();
    }
  }
}

function startSharedSync() {
  if (!sharedBackend.enabled || sharedSyncStarted) return;
  sharedSyncStarted = true;
  scheduleSharedSync();
}

function setScreen(next) {
  if (next.name === "studentSpotlights" && screen.name !== next.name) hideTeacherSpotlightLikes = true;
  const previousInterval = sharedSyncInterval();
  screen = next;
  if (sharedSyncInterval() !== previousInterval) scheduleSharedSync();
  render();
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
}

function leaveColtRun() {
  if (isDirectColtRunPath()) {
    window.location.assign("/");
    return;
  }
  setScreen({ name: "home" });
}

async function openTeacherDashboard() {
  await loadClassroomPassData(false);
  dashboardSection = "overview";
  sessionStorage.setItem("teacherDashboardSection", dashboardSection);
  setScreen({ name: "dashboard" });
}

function saveLinks(next) {
  links = normalizeSharedLinks(next);
  store.saveLinks(links);
  if (sharedBackend.enabled && isTeacher()) {
    sharedBackend.saveLinks(links).then(result => {
      if (!result || !Array.isArray(result.links)) return;
      links = normalizeSharedLinks(result.links);
      store.saveLinks(links);
      if (!isEditingForm()) render();
    }).catch(error => {
      authMessage = error.message;
      loadSharedState(true);
    });
  }
  render();
}

function saveWebsiteRequests(next, shouldRender = true) {
  websiteRequests = normalizeRequests(next);
  store.saveRequests(websiteRequests);
  if (sharedBackend.enabled) sharedBackend.saveWebsiteRequests(websiteRequests).catch(error => {
    authMessage = error.message;
    loadSharedState(true);
  });
  if (shouldRender) render();
}

function saveClassThreads(next, shouldRender = true) {
  classThreads = normalizeThreads(next);
  store.saveThreads(classThreads);
  if (sharedBackend.enabled) sharedBackend.saveThreads(classThreads).then(result => {
    if (result && result.threads) {
      classThreads = normalizeThreads(result.threads);
      store.saveThreads(classThreads);
      if (["coltCorner", "thread"].includes(screen.name)) render();
    }
  }).catch(error => {
    authMessage = error.message;
    loadSharedState(true);
  });
  if (shouldRender) render();
}

async function saveDailyLaunch(next, shouldRender = true) {
  const current = normalizeDailyLaunch(dailyLaunch);
  const targetGrades = Array.isArray(next.grades) && next.grades.length
    ? [...new Set(next.grades.map(String).filter(grade => CLASSROOM_GRADES.includes(grade)))]
    : [CLASSROOM_GRADES.includes(String(next.grade)) ? String(next.grade) : teacherDailyLaunchGrade];
  const updatedAt = next.updatedAt || new Date().toISOString();
  targetGrades.forEach(grade => {
    current.grades[grade] = { message: next.message, updatedAt };
  });
  dailyLaunch = current;
  store.saveDailyLaunch(dailyLaunch);
  if (sharedBackend.enabled) {
    try {
      const result = await sharedBackend.saveDailyLaunch({ message: next.message, grade: next.grade, grades: targetGrades });
      if (result && result.dailyLaunch) {
        dailyLaunch = normalizeDailyLaunch(result.dailyLaunch);
        store.saveDailyLaunch(dailyLaunch);
      }
    } catch {
      await sharedBackend.saveWebsiteRequests([dailyLaunchRequestMarker(dailyLaunch), classTimerRequestMarker(), randomActivityRequestMarker(), ...websiteRequests]).catch(() => {});
    }
  }
  if (shouldRender) render();
  return dailyLaunch;
}

function saveClassTimer(next, shouldRender = true) {
  classTimer = normalizeClassTimer(next);
  store.saveClassTimer(classTimer);
  if (sharedBackend.enabled) {
    sharedBackend.saveClassTimer(classTimer)
      .catch(() => sharedBackend.saveWebsiteRequests([dailyLaunchRequestMarker(), classTimerRequestMarker(classTimer), randomActivityRequestMarker(), ...websiteRequests]).catch(() => {}));
  }
  if (shouldRender) render();
}

function saveRandomActivitySettings(next, shouldRender = true) {
  randomActivitySettings = normalizeRandomActivitySettings(next);
  if (randomActivitySettings.locked) randomActivity = null;
  store.saveRandomActivitySettings(randomActivitySettings);
  if (sharedBackend.enabled) {
    sharedBackend.saveRandomActivitySettings(randomActivitySettings)
      .catch(() => sharedBackend.saveWebsiteRequests([dailyLaunchRequestMarker(), classTimerRequestMarker(), randomActivityRequestMarker(randomActivitySettings), ...websiteRequests]).catch(() => {}));
  }
  if (shouldRender) render();
}

function saveMutedStudents(next, shouldRender = true) {
  mutedStudents = normalizeMutedStudents(next);
  store.saveMutedStudents(mutedStudents);
  if (sharedBackend.enabled) sharedBackend.saveMutedStudents(mutedStudents).catch(() => {});
  if (shouldRender) render();
}

function updateLink(id, changes) {
  saveLinks(links.map(link => link.id === id ? { ...link, ...changes } : link));
}

function toggleTheme() {
  theme = theme === "night" ? "light" : "night";
  store.setTheme(theme);
  render();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getClassTimerRemaining(timer = classTimer) {
  const normalized = normalizeClassTimer(timer);
  if (normalized.status === "running" && normalized.endAt) {
    return Math.max(0, Math.ceil((new Date(normalized.endAt).getTime() - Date.now()) / 1000));
  }
  if (normalized.status === "ended") return 0;
  return Math.max(0, Number(normalized.remainingSeconds) || 0);
}

function formatTimerSeconds(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(total / 60);
  const remaining = total % 60;
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function classTimerStatusText(timer = classTimer) {
  const normalized = normalizeClassTimer(timer);
  const remaining = getClassTimerRemaining(normalized);
  if (normalized.status === "idle") return "No timer is showing.";
  if (normalized.status === "ended" || remaining <= 0) return "Time is up.";
  if (normalized.status === "paused") return `${formatTimerSeconds(remaining)} paused.`;
  return `${formatTimerSeconds(remaining)} remaining.`;
}

function renderClassTimerBadge() {
  const normalized = normalizeClassTimer(classTimer);
  if (normalized.status === "idle") return "";
  const remaining = getClassTimerRemaining(normalized);
  const ended = normalized.status === "ended" || remaining <= 0;
  return `
    <section class="class-timer-badge ${ended ? "is-ended" : ""}" aria-label="Class timer">
      <span>${escapeHtml(normalized.title)}</span>
      <strong id="classTimerDisplay">${escapeHtml(ended ? "Time is up" : formatTimerSeconds(remaining))}</strong>
    </section>
  `;
}

function refreshClassTimerBadge() {
  const current = app.querySelector('.class-timer-badge');
  const html = renderClassTimerBadge();
  if (current) {
    if (html) current.outerHTML = html;
    else current.remove();
  } else if (html) app.insertAdjacentHTML('beforeend', html);
  startClassTimerClock();
}

function refreshDirectMessageIndicators() {
  const count = unreadDirectMessageCount();
  app.querySelectorAll('.header-message-control').forEach(button => {
    button.setAttribute('aria-label', count ? count + ' unread ' + (count === 1 ? 'message' : 'messages') : 'Open private messages');
    let badge = button.querySelector('.header-message-badge');
    if (!count) badge?.remove();
    else {
      if (!badge) { badge = document.createElement('span'); badge.className = 'header-message-badge'; badge.setAttribute('aria-hidden', 'true'); button.append(badge); }
      badge.textContent = count > 99 ? '99+' : String(count);
    }
  });
  const current = app.querySelector('.direct-message-notification');
  const html = renderDirectMessageNotification();
  if (current) { if (html) current.outerHTML = html; else current.remove(); }
  else if (html) app.insertAdjacentHTML('beforeend', html);
}

function getActiveLinks() {
  return links.filter(link => link.active);
}

function pickRandomActivity() {
  const available = getActiveLinks();
  if (!available.length) return null;
  return available[Math.floor(Math.random() * available.length)];
}

function sanitizeLaunchHtml(value) {
  const raw = String(value || "");
  const template = document.createElement("template");
  template.innerHTML = raw.includes("<") ? raw : escapeHtml(raw).replace(/\n/g, "<br>");
  const allowed = new Set(["B", "STRONG", "I", "EM", "U", "UL", "OL", "LI", "BR", "DIV", "P", "SPAN", "FONT"]);
  const allowedStyles = new Set(["color", "background-color", "font-family", "font-size", "text-align"]);
  const safeCssValue = value => /^[#(),.%\w\s-]+$/.test(value);
  const cleanStyle = node => {
    const pieces = [];
    const style = node.getAttribute("style") || "";
    style.split(";").forEach(part => {
      const [rawName, ...rawValue] = part.split(":");
      const name = (rawName || "").trim().toLowerCase();
      const cssValue = rawValue.join(":").trim();
      if (allowedStyles.has(name) && cssValue && safeCssValue(cssValue)) pieces.push(`${name}: ${cssValue}`);
    });
    if (node.tagName === "FONT") {
      const color = node.getAttribute("color");
      const face = node.getAttribute("face");
      const size = node.getAttribute("size");
      const sizeMap = { "2": "12px", "3": "14px", "4": "16px", "5": "18px", "6": "24px" };
      if (color && safeCssValue(color)) pieces.push(`color: ${color}`);
      if (face && safeCssValue(face)) pieces.push(`font-family: ${face}`);
      if (sizeMap[size]) pieces.push(`font-size: ${sizeMap[size]}`);
    }
    const align = node.getAttribute("align");
    if (["left", "center", "right"].includes(align)) pieces.push(`text-align: ${align}`);
    return pieces.length ? ` style="${escapeHtml(pieces.join("; "))}"` : "";
  };
  const cleanNode = node => {
    if (node.nodeType === Node.TEXT_NODE) return escapeHtml(node.textContent);
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    if (!allowed.has(node.tagName)) return Array.from(node.childNodes).map(cleanNode).join("");
    if (node.tagName === "BR") return "<br>";
    const tag = { STRONG: "b", EM: "i", DIV: "p", FONT: "span" }[node.tagName] || node.tagName.toLowerCase();
    const inner = Array.from(node.childNodes).map(cleanNode).join("");
    if (!inner.trim() && !["ul", "ol"].includes(tag)) return "";
    const style = ["span", "p", "li"].includes(tag) ? cleanStyle(node) : "";
    return `<${tag}${style}>${inner}</${tag}>`;
  };
  const cleaned = Array.from(template.content.childNodes).map(cleanNode).join("").trim();
  return cleaned || escapeHtml(DEFAULT_DAILY_LAUNCH.message);
}

function getLaunchPlainText(html) {
  const box = document.createElement("div");
  box.innerHTML = sanitizeLaunchHtml(html);
  return box.textContent.trim();
}

function runEditorCommand(command, value = null) {
  document.execCommand(command, false, value);
  if (command === "hiliteColor") document.execCommand("backColor", false, value);
}

function saveEditorSelection(editor) {
  const selection = window.getSelection();
  if (!selection || !selection.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!editor.contains(range.commonAncestorContainer)) return null;
  return range.cloneRange();
}

function restoreEditorSelection(editor, range) {
  if (!range) return;
  editor.focus();
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function applyEditorInlineStyle(editor, range, styles) {
  restoreEditorSelection(editor, range);
  const selection = window.getSelection();
  if (!selection || !selection.rangeCount) return null;
  const activeRange = selection.getRangeAt(0);
  if (!editor.contains(activeRange.commonAncestorContainer) || activeRange.collapsed) return saveEditorSelection(editor);

  const span = document.createElement("span");
  Object.entries(styles).forEach(([property, value]) => {
    span.style[property] = value;
  });
  span.appendChild(activeRange.extractContents());
  activeRange.insertNode(span);

  const nextRange = document.createRange();
  nextRange.selectNodeContents(span);
  selection.removeAllRanges();
  selection.addRange(nextRange);
  editor.focus();
  return nextRange.cloneRange();
}

function normalizeStudentName(name) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

function isStudentMuted(name) {
  const normalized = normalizeStudentName(name);
  return mutedStudents.some(student => student.normalized === normalized);
}

function formatShortDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function getThreadReplies(thread) {
  return Array.isArray(thread.replies) ? thread.replies : [];
}

function getThreadLastPost(thread) {
  const replies = getThreadReplies(thread);
  return replies.length ? replies[replies.length - 1] : thread;
}

function sortedThreads() {
  return [...classThreads].sort((a, b) => {
    const aDate = new Date(getThreadLastPost(a).createdAt || a.createdAt).getTime();
    const bDate = new Date(getThreadLastPost(b).createdAt || b.createdAt).getTime();
    return bDate - aDate;
  });
}

function pageHeader(title, subtitle = "", back = false, trailing = "") {
  const fallbackTrailing = `<div class="header-actions">
    <button class="mode-btn" title="Switch color mode" data-action="toggleTheme">${theme === "night" ? "Light" : "Night"}</button>
  </div>`;
  return `
    <div class="topbar">
      <div class="title-group">
        ${back ? `<button class="back-btn" data-action="back"> Back</button>` : ""}
        ${!back && title === "Classroom Launchpad" ? `<span class="school-logo-frame"><img class="school-logo" src="assets/st-cletus-header-static.png?v=20261109-static1" width="2172" height="724" alt="St. Cletus Catholic School" decoding="async" fetchpriority="high"></span>` : ""}
        ${!back && title === "Classroom Launchpad" ? `<p class="teacher-name">MR. NIEVES' COMPUTER CLASS</p>` : ""}
        ${!back && title === "Classroom Launchpad" ? `<h1 class="home-title-art" aria-label="Classroom Launchpad"><picture><source type="image/webp" srcset="assets/classroom-launchpad-title-lossless.webp?v=20261108-startup-v1"><img src="assets/classroom-launchpad-title.png" width="1983" height="793" alt="" fetchpriority="high"></picture></h1>` : `<h1>${escapeHtml(title)}</h1>`}
        ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ""}
      </div>
      ${trailing || fallbackTrailing}
    </div>
  `;
}

function formatClassroomPassTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function formatClassroomPassDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
}

function classroomPassDateKey(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

function classroomPassDuration(start, end = Date.now()) {
  const startTime = Date.parse(start);
  const endTime = typeof end === "number" ? end : Date.parse(end);
  if (!Number.isFinite(startTime) || !Number.isFinite(endTime)) return "—";
  const totalSeconds = Math.max(0, Math.floor((endTime - startTime) / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return hours
    ? `${hours}h ${String(minutes).padStart(2, "0")}m`
    : `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function renderAuthButton() {
  if (isSignedIn()) {
    const fullName = String(authSession.name || "Student").trim();
    const commaName = fullName.split(",");
    const firstName = (commaName.length > 1 ? commaName[1] : commaName[0]).trim().split(/\s+/)[0] || "Student";
    const displayName = isTeacher() ? (fullName || "Mr. Nieves") : firstName;
    const roleLabel = isTeacher() ? "Teacher" : `Grade ${authSession.grade || "Student"}`;
    const messageCount = unreadDirectMessageCount();
    const safeAvatar = normalizeProfileAvatarUrl(authSession.avatarUrl);
    const plainAvatar = safeAvatar
      ? `<img class="header-account-avatar" src="${escapeHtml(safeAvatar)}" alt="">`
      : `<span class="header-account-avatar header-account-initials" aria-hidden="true">${escapeHtml(forumInitials(fullName))}</span>`;
    const avatar = normalizeProfileFrame(authSession.profileFrame) === "none" ? plainAvatar
      : `<span class="header-frame-slot" aria-hidden="true">${renderForumAvatar(fullName, safeAvatar, "", authSession.profileFrame)}</span>`;
    const bellIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"></path><path d="M10 21h4"></path></svg>`;
    const chevron = `<svg class="header-account-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m7 10 5 5 5-5"></path></svg>`;
    return `
      <button class="header-message-control" type="button" data-action="openMessages" aria-label="${messageCount ? `${messageCount} unread ${messageCount === 1 ? "message" : "messages"}` : "Open private messages"}" title="Private Messages">
        ${bellIcon}
        ${messageCount ? `<span class="header-message-badge" aria-hidden="true">${messageCount > 99 ? "99+" : messageCount}</span>` : ""}
      </button>
      <details class="header-account-menu">
        <summary class="header-account-summary" aria-label="Open account menu for ${escapeHtml(displayName)}">
          ${avatar}
          <span class="header-account-copy"><strong>${isTeacher() ? escapeHtml(displayName) : `Hi, ${escapeHtml(displayName)}`}</strong><small>${escapeHtml(roleLabel)}</small></span>
          ${chevron}
        </summary>
        <div class="header-account-panel">
          <div class="header-account-identity">
            ${avatar}
            <span><strong>${escapeHtml(fullName)}</strong><small>${escapeHtml(roleLabel)}</small></span>
          </div>
          <div class="header-account-links">
            <button type="button" data-action="openMyProfile"><span aria-hidden="true">&#9673;</span>My Profile</button>
            ${sharedBackend.enabled && screen.name === "home" ? '<button type="button" data-action="homeBackground"><span aria-hidden="true">▧</span>Change background</button>' : ""}
            <button type="button" data-companion-open><span aria-hidden="true">&#9733;</span>My Pet</button>
            <button type="button" data-action="collectibleShelf" data-shelf-side="left"><span aria-hidden="true">&#9881;</span>Customize left shelf</button>
            <button type="button" data-action="collectibleShelf" data-shelf-side="right"><span aria-hidden="true">&#9881;</span>Customize right shelf</button>
            ${isTeacher()
              ? `<button type="button" data-action="teacherDashboard"><span aria-hidden="true">&#9638;</span>Teacher Dashboard</button>
                 <button type="button" data-action="teacherSettings"><span aria-hidden="true">&#9881;</span>Settings</button>`
              : `<button type="button" data-action="account"><span aria-hidden="true">&#9679;</span>Change Password</button>`}
            <button type="button" data-action="openMessages"><span aria-hidden="true">&#9993;</span>Private Messages${messageCount ? `<b>${messageCount}</b>` : ""}</button>
            <button type="button" data-action="toggleTheme"><span aria-hidden="true">${theme === "night" ? "&#9728;" : "&#9790;"}</span>Switch to ${theme === "night" ? "Light" : "Night"} Mode</button>
            <button type="button" class="header-account-logout" data-action="logout"><span aria-hidden="true">&#10140;</span>Log Out</button>
          </div>
        </div>
      </details>
    `;
  }
  return `
    <button class="login-btn" data-action="login">Launchpad Login</button>
    <button class="header-utility-control" type="button" title="Switch color mode" aria-label="Switch color mode" data-action="toggleTheme">${theme === "night" ? "&#9728;" : "&#9790;"}</button>
    <button class="header-utility-control" type="button" title="Teacher Login" aria-label="Teacher Login" data-action="teacher">&#9881;</button>
  `;
}

function renderHeaderEnergyPaths() {
  const wave = "M0 15 L30 15 L40 12 L49 18 L60 15 L91 15 L101 9 L112 21 L123 15 L152 15 L162 12 L171 18 L182 15 L240 15";
  return `<path class="home-header-energy-base" d="${wave}"></path><path class="home-header-energy-pulse" d="${wave}"></path>`;
}

function renderStudentForumEnergy() {
  return `<div class="student-forum-energy" aria-hidden="true"><span class="home-header-energy"><svg focusable="false"><defs><pattern id="studentForumEnergyWave" width="240" height="30" patternUnits="userSpaceOnUse">${renderHeaderEnergyPaths()}</pattern></defs><rect width="100%" height="30" fill="url(#studentForumEnergyWave)"></rect></svg></span></div>`;
}

function renderHomeHeaderControls() {
  return `
    <div class="header-actions home-header-actions">
      <nav class="home-header-rail" aria-label="Classroom Launchpad account and apps">
        <div class="home-header-apps">
          <button class="portal-btn" data-action="open" data-url="https://www.plusportals.com/StCletus">PlusPortal</button>
          ${renderGoogleHeaderControls()}
        </div>
        <span class="home-header-energy" aria-hidden="true">
          <svg viewBox="0 0 240 30" preserveAspectRatio="none" focusable="false">
            ${renderHeaderEnergyPaths()}
          </svg>
        </span>
        <div class="home-header-user">${renderAuthButton()}</div>
      </nav>
    </div>
  `;
}

function renderGoogleHeaderControls() {
  const googleApps = [
    { name: "Gmail", icon: "assets/google-gmail.svg", url: "https://mail.google.com/" },
    { name: "Google Drive", icon: "assets/google-drive.svg", url: "https://drive.google.com/" },
    { name: "Google Docs", icon: "assets/google-docs.svg", url: "https://docs.google.com/document/u/0/" },
    { name: "Google Slides", icon: "assets/google-slides.svg", url: "https://docs.google.com/presentation/u/0/" },
    { name: "Google Sheets", icon: "assets/google-sheets.svg", url: "https://docs.google.com/spreadsheets/u/0/" },
    { name: "Google Classroom", icon: "assets/google-classroom.svg?v=20260905-crimson1", url: "https://classroom.google.com/" }
  ];
  return `
    <details class="google-apps-menu">
      <summary class="google-apps-trigger" title="Google Apps" aria-label="Open Google Apps menu">
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
          <circle cx="5" cy="5" r="1.8"></circle><circle cx="12" cy="5" r="1.8"></circle><circle cx="19" cy="5" r="1.8"></circle>
          <circle cx="5" cy="12" r="1.8"></circle><circle cx="12" cy="12" r="1.8"></circle><circle cx="19" cy="12" r="1.8"></circle>
          <circle cx="5" cy="19" r="1.8"></circle><circle cx="12" cy="19" r="1.8"></circle><circle cx="19" cy="19" r="1.8"></circle>
        </svg>
      </summary>
      <div class="google-apps-panel" aria-label="Google Apps">
        <div class="google-apps-panel-heading">
          <strong>Google Apps</strong>
          <span>Open in a new tab</span>
        </div>
        <button class="google-app-link header-mobile-portal-link" type="button" data-action="open" data-url="https://www.plusportals.com/StCletus">
          <span class="google-app-icon" aria-hidden="true"><img src="assets/st-cletus-logo-night.png" alt="" loading="eager" decoding="async"></span>
          <span>PlusPortal</span>
        </button>
        ${googleApps.map(appItem => `
          <button class="google-app-link" type="button" data-action="openGoogleApp" data-url="${escapeHtml(appItem.url)}">
            <span class="google-app-icon" aria-hidden="true">
              <img src="${escapeHtml(appItem.icon)}" alt="" loading="eager" decoding="async">
            </span>
            <span>${escapeHtml(appItem.name)}</span>
          </button>
        `).join("")}
      </div>
    </details>
    <button class="google-signin-btn" type="button" data-action="open" data-url="https://accounts.google.com/">Google Sign In</button>
  `;
}

function categoryTopbar() {
  return `
    <div class="topbar category-topbar">
      <button class="back-btn" data-action="back"> Back</button>
      <div class="header-actions">
        <button class="mode-btn" title="Switch color mode" data-action="toggleTheme">${theme === "night" ? "Light" : "Night"}</button>
      </div>
    </div>
  `;
}

function renderHomeNavigation() {
  return `
    <button class="home-nav-mobile-trigger" type="button" data-action="toggleHomeNavigation" aria-controls="homeQuickNavigation" aria-expanded="${homeNavigationMobileOpen ? "true" : "false"}">
      <span aria-hidden="true">&#9776;</span><strong>Quick Navigation</strong>
    </button>
    <aside id="homeQuickNavigation" class="home-quick-navigation" aria-label="Homepage quick navigation">
      <header class="home-quick-navigation-header">
        <strong>Quick Navigation</strong>
        <button class="home-nav-collapse" type="button" data-action="toggleHomeNavigationCollapse" aria-label="${homeNavigationCollapsed ? "Expand quick navigation" : "Collapse quick navigation"}" aria-expanded="${homeNavigationCollapsed ? "false" : "true"}">
          <span aria-hidden="true">${homeNavigationCollapsed ? "&#8250;&#8250;" : "&#8249;&#8249;"}</span>
        </button>
        <button class="home-nav-close" type="button" data-action="closeHomeNavigation" aria-label="Close quick navigation">&#10005;</button>
      </header>
      <nav class="home-navigation-list">
        ${HOME_NAVIGATION_ITEMS.filter(item => !item.requiresAuth || isSignedIn()).map(item => `
          <button class="home-navigation-button ${homeNavigationActive === item.id ? "is-active" : ""}" type="button" data-action="homeNavigate" data-target="${item.id}" title="${escapeHtml(item.label)}" ${homeNavigationActive === item.id ? 'aria-current="location"' : ""}>
            <span class="home-navigation-icon ${item.id === "home-top" ? "is-home-icon" : item.id === "home-launch" ? "is-launchpad-icon" : item.id === "home-expectations" ? "is-expectations-icon" : item.id === "home-categories" ? "is-categories-icon" : item.id === "home-student-spotlight" ? "is-spotlight-icon" : item.id === "home-google-classroom" ? "is-google-classroom-icon" : item.id === "home-classroom-pass" ? "is-pass-icon" : item.id === "home-colt-corner" ? "is-corner-icon" : ""}" aria-hidden="true">${item.icon}</span>
            <span class="home-navigation-label">${escapeHtml(item.label)}</span>
          </button>
        `).join("")}
      </nav>
      <button class="home-navigation-button home-navigation-top" type="button" data-action="homeNavigate" data-target="home-top" title="Back to Top">
        <span class="home-navigation-icon" aria-hidden="true">&#8593;</span>
        <span class="home-navigation-label">Back to Top</span>
      </button>
    </aside>
    <button class="home-navigation-backdrop" type="button" data-action="closeHomeNavigation" aria-label="Close quick navigation"></button>
  `;
}

function coltRunTopbar() {
  return `
    <div class="topbar category-topbar">
      <button class="back-btn" data-action="back">Back</button>
      <div class="header-actions">
        <button class="outline-btn" type="button" data-colt-run="copyLink">Copy Game Link</button>
        <button class="mode-btn" title="Switch color mode" data-action="toggleTheme">${theme === "night" ? "Light" : "Night"}</button>
      </div>
    </div>
  `;
}

function renderHome() {
  const today = new Date();
  const christmasLights = today.getMonth() === 11 || (today.getMonth() === 10 && today.getDate() >= 21);
  return `
    <div class="home-layout ${homeNavigationCollapsed ? "is-nav-collapsed" : ""} ${homeNavigationMobileOpen ? "is-mobile-nav-open" : ""}">
    ${renderHomeNavigation()}
    <div class="home-page-content${christmasLights ? ' has-christmas-lights' : ''}">
    <section id="home-top" class="hero-panel home-navigation-anchor">
      ${christmasLights ? '<div class="home-christmas-lights" aria-hidden="true"></div>' : ""}
      ${pageHeader(
        "Classroom Launchpad",
        "",
        false,
        renderHomeHeaderControls()
      )}
      <img class="hero-static-art${christmasLights ? ' hero-christmas-colt' : ''}" src="${christmasLights ? 'assets/hero-colt-christmas.webp' : 'assets/hero-colt-static.jpg?v=20261031-v1'}" alt="" aria-hidden="true" fetchpriority="high" decoding="async" width="1536" height="1024">
      ${window.HomeBackground.art(authSession.homeBackground)}
      <div class="home-display-row">
        <div class="home-shelf-position" data-shelf-position="left">${homeSceneSessionReady ? window.CollectibleShelf.render(authSession, 'left') : ""}</div>
        ${window.LaunchpadScenes.render(authSession, homeProfileVideo, homeSceneSessionReady)}
        <div class="home-shelf-position" data-shelf-position="right">${homeSceneSessionReady ? window.CollectibleShelf.render(authSession, 'right') : ""}</div>
      </div>
      ${christmasLights ? '<div class="home-evergreen-corners" aria-hidden="true"></div>' : ""}
    </section>
    ${christmasLights ? '<div class="home-christmas-lights home-lights-divider" aria-hidden="true"></div>' : ""}
    <section id="homeBody">
      ${renderHomeDefault()}
    </section>
    </div>
    </div>
  `;
}

function myLaunchpadCatalog() {
  const approved = links.filter(link=>link.active).filter(link=>link.url===COLT_RUN_URL||/^https?:\/\//i.test(link.url)).map(link=>({id:`link:${link.id}`,title:link.title,category:link.category,...(link.url===COLT_RUN_URL?{action:'openColtRun',icon:'▶'}:{url:link.url})}));
  return [
    {id:'app:classroom',title:'Google Classroom',category:'Assignments & feedback',url:GOOGLE_CLASSROOM_URL,icon:'▣'},
    {id:'app:spotlight',title:'Student Spotlight',category:'Class creations',action:'openStudentSpotlights',icon:'✦'},
    {id:'app:corner',title:'Colt Corner',category:'Class discussions',action:'openColtCorner',icon:'☏'},
    {id:'app:drive',title:'Google Drive',category:'Your files',url:'https://drive.google.com/',icon:'△'},
    {id:'app:slides',title:'Google Slides',category:'Presentations',url:'https://docs.google.com/presentation/u/0/',icon:'▤'},
    {id:'app:docs',title:'Google Docs',category:'Documents',url:'https://docs.google.com/document/u/0/',icon:'▥'},
    ...approved
  ];
}

function renderHomeDefault() {
  return `
    <section id="home-launch" class="launch-row home-navigation-anchor" aria-label="My Launchpad">
      ${window.MyLaunchpad.render()}
    </section>
    <section id="home-expectations" class="rules-card home-navigation-anchor">
      <div class="expectations-copy">
        <div class="expectations-rules">
          <span class="expectations-kicker"><span aria-hidden="true">&#10003;</span>Classroom Standards</span>
          <h3>Classroom Launchpad Expectations</h3>
          <ol aria-label="Classroom Launchpad expectations">
            ${CLASSROOM_EXPECTATIONS.map((rule, index) => `<li><span class="expectation-check" aria-hidden="true">&#10003;</span><span class="expectation-number">${index + 1}.</span><span>${escapeHtml(rule)}</span></li>`).join("")}
          </ol>
        </div>
        <figure class="expectations-colt">
          <video autoplay muted loop playsinline aria-label="Animated Colts horse graphic">
            <source data-src="assets/expectations-colt.mp4?v=20260905-optimized1" type="video/mp4">
          </video>
        </figure>
        <section class="calendar-card" aria-label="Current date and time">
          <div class="calendar-card-top">
            <span class="calendar-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M6 2v3M18 2v3M3.5 8h17M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z"></path><path d="M7 12h2M11 12h2M15 12h2M7 16h2M11 16h2M15 16h2"></path></svg></span>
            <span id="calendarDay" class="calendar-day">Today</span>
          </div>
          <span id="calendarDate" class="calendar-date"></span>
          <span id="calendarYear" class="calendar-year"></span>
          <span class="calendar-divider" aria-hidden="true"></span>
          <span id="calendarTime" class="calendar-time"></span>
          <span class="calendar-live"><i aria-hidden="true"></i>Live</span>
        </section>
      </div>
    </section>
    <div id="home-categories" class="home-navigation-anchor">
      <h2 class="section-title">Website Categories</h2>
      <section class="category-grid">
        ${categories.map(category => categoryCard(category)).join("")}
      </section>
    </div>
    ${isSignedIn() ? `<div id="home-student-spotlight" class="home-navigation-anchor">${renderStudentSpotlightPreview()}</div>` : ""}
    <div id="home-google-classroom" class="home-navigation-anchor">${renderGoogleClassroomPreview()}</div>
    <div id="home-classroom-pass" class="home-navigation-anchor">${renderClassroomPassPreview()}</div>
    <div id="home-colt-corner" class="home-navigation-anchor">${renderColtCornerPreview()}</div>
    <div id="home-feedback" class="home-navigation-anchor">${renderStudentWebsiteRequest()}</div>
  `;
}

function spotlightMediaUrl(item) {
  return `/api/student-spotlights/${encodeURIComponent(item.id)}/file`;
}

function spotlightThumbnailUrl(item) {
  return `/api/student-spotlights/${encodeURIComponent(item.id)}/thumbnail?v=${encodeURIComponent(item.updatedAt || "1")}`;
}

function googleSlidesPreviewInfo(projectUrl) {
  try {
    const url = new URL(projectUrl);
    if (url.hostname !== "docs.google.com") return null;
    const match = url.pathname.match(/^\/presentation\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/);
    if (!match) return null;
    const slideMatch = `${url.search}${url.hash}`.match(/(?:slide=id\.|pageid=)([a-zA-Z0-9_-]+)/i);
    const pageId = slideMatch ? slideMatch[1] : "p";
    const thumbnail = new URL(`https://docs.google.com/presentation/d/${match[1]}/export/png`);
    thumbnail.searchParams.set("id", match[1]);
    thumbnail.searchParams.set("pageid", pageId);
    return { thumbnailUrl: thumbnail.toString() };
  } catch {
    return null;
  }
}

function renderSpotlightArtwork(item, compact = false) {
  if (item.hasMedia && item.mediaKind === "image") {
    const original = spotlightMediaUrl(item);
    const source = item.hasThumbnail ? spotlightThumbnailUrl(item) : original;
    return `<img src="${source}" ${item.hasThumbnail ? `data-spotlight-original="${original}"` : ""} alt="Preview of ${escapeHtml(item.title)}" loading="lazy">`;
  }
  if (item.hasMedia && ["pdf", "powerpoint"].includes(item.mediaKind)) {
    const previewLabel = item.mediaKind === "powerpoint" ? "First-slide" : "First-page";
    return `<img class="spotlight-document-thumbnail" src="${spotlightThumbnailUrl(item)}" alt="${previewLabel} preview of ${escapeHtml(item.title)}" loading="lazy">`;
  }
  const googleSlidesPreview = googleSlidesPreviewInfo(item.projectUrl);
  if (googleSlidesPreview) {
    return `<img class="spotlight-document-thumbnail spotlight-google-slides-thumbnail" src="${escapeHtml(googleSlidesPreview.thumbnailUrl)}" alt="First-slide preview of ${escapeHtml(item.title)}" loading="lazy">`;
  }
  return `<span class="spotlight-file-art ${compact ? "is-compact" : ""}" aria-hidden="true"><b>&#9733;</b><small>Featured Work</small></span>`;
}

function renderStudentSpotlightPreview() {
  return `
    <section class="student-spotlight-preview">
      <div class="student-spotlight-preview-copy">
        <span class="feature-kicker">Student Showcase</span>
        <h2>Student Work Spotlight</h2>
        <p>Explore creative projects and outstanding work from students across Classroom Launchpad.</p>
        <button class="primary-btn" type="button" data-action="openStudentSpotlights">Open Student Spotlight</button>
      </div>
      <div class="student-spotlight-preview-artwork">
        <img src="assets/student-spotlight-home-art.webp" alt="Creative Work, Great Ideas, Student Success">
      </div>
    </section>
  `;
}

function renderSpotlightLike(item) {
  const count = item.likeCount || 0;
  const total = `${count} ${count === 1 ? "like" : "likes"}`;
  const icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h4v11H3zM7 11l5-6V2c3 0 4 2 3 5l-1 3h5a2 2 0 0 1 2 2.4l-1.5 7a2 2 0 0 1-2 1.6H11l-4-2z"/></svg>`;
  const hideSelection = authSession?.role === "teacher" && hideTeacherSpotlightLikes;
  if (hideSelection || !["student", "teacher"].includes(authSession?.role) || !sharedBackend.enabled || (item.expiresAt && Date.parse(item.expiresAt) <= Date.now())) {
    return `<span class="spotlight-like" aria-label="${total}" role="img">${icon} ${count}</span>`;
  }
  return `<button type="button" class="spotlight-like" data-action="spotlightLike" data-id="${escapeHtml(item.id)}" aria-pressed="${Boolean(item.likedByMe)}" aria-label="Like ${escapeHtml(item.title)}, ${total}" title="Like anonymously">${icon} <span>${count}</span></button>`;
}

function renderStudentSpotlightCard(item) {
  const openUrl = item.projectUrl || (item.hasMedia ? spotlightMediaUrl(item) : "");
  const searchText = `${item.displayName || ""} ${item.title || ""} ${item.description || ""} grade ${item.grade || ""}`.toLowerCase();
  return `
    <article class="student-spotlight-card" data-spotlight-search="${escapeHtml(searchText)}">
      <figure class="student-spotlight-card-art">
        ${renderSpotlightArtwork(item)}
        <span class="student-spotlight-grade-ribbon">Grade ${escapeHtml(item.grade)}</span>
      </figure>
      <div class="student-spotlight-card-copy">
        <h3>${escapeHtml(item.title)}</h3>
        <p class="student-spotlight-byline">By ${escapeHtml(item.displayName)}</p>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        <div class="spotlight-card-actions">
          ${renderSpotlightLike(item)}
          ${item.hasVideo ? `<a class="outline-btn spotlight-video" href="/api/student-spotlights/${encodeURIComponent(item.id)}/video" target="_blank" rel="noopener" aria-label="Watch video for ${escapeHtml(item.title)}"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none"><rect x="1.5" y="3.5" width="17" height="13" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="m8 6.5 5.5 3.5L8 13.5z" fill="currentColor"/></svg> Vid</a>` : ""}
          ${openUrl ? `<button class="primary-btn student-spotlight-view-project" type="button" data-action="open" data-url="${escapeHtml(openUrl)}">View Project <span aria-hidden="true">&#8594;</span></button>` : ""}
        </div>
      </div>
    </article>
  `;
}

function spotlightCollectionKey(name) {
  return String(name || "").trim().toLocaleLowerCase();
}

function studentSpotlightCollections(items) {
  // Keep this assignment available before its first student project is featured.
  const fallFestivalName = "Design a Fall Festival";
  const fallFestivalKey = spotlightCollectionKey(fallFestivalName);
  const collections = new Map([[fallFestivalKey, { key: fallFestivalKey, name: fallFestivalName, items: [] }]]);
  items.forEach(item => {
    const name = String(item.collectionName || item.title || "Featured Work").trim();
    const key = spotlightCollectionKey(name);
    if (!collections.has(key)) collections.set(key, { key, name, items: [] });
    collections.get(key).items.push(item);
  });
  return [...collections.values()]
    .map(collection => ({
      ...collection,
      items: [...collection.items].sort((a, b) => {
        const nameComparison = String(a.displayName || "").localeCompare(String(b.displayName || ""), undefined, { sensitivity: "base" });
        return nameComparison || String(a.title || "").localeCompare(String(b.title || ""), undefined, { sensitivity: "base" });
      })
    }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
}

function renderStudentSpotlightFolderCollage(collection) {
  const previews = [null, null, null, null, null];
  const remaining = [];
  collection.items.forEach(item => {
    const position = Number(item.folderPreviewPosition);
    if (position >= 1 && position <= 5 && !previews[position - 1]) previews[position - 1] = item;
    else remaining.push(item);
  });
  previews.forEach((item, index) => {
    if (!item) previews[index] = remaining.shift() || null;
  });
  return `
    <div class="student-spotlight-folder-collage" aria-hidden="true">
      ${previews.map((item, index) => `
        <figure class="student-spotlight-folder-preview ${item ? "" : "is-placeholder"}">
          ${item ? renderSpotlightArtwork(item, true) : `<span><b>${index + 1}</b><small>Student Work</small></span>`}
        </figure>
      `).join("")}
    </div>
  `;
}

function renderStudentSpotlightPage() {
  if (!isSignedIn()) {
    return `${pageHeader("Student Work Spotlight", "Sign in to view featured student projects.", true)}<section class="auth-card"><button class="primary-btn" data-action="login">Launchpad Login</button></section>`;
  }
  const published = studentSpotlights.filter(item => item.status !== "hidden");
  const collections = studentSpotlightCollections(published);
  const selectedCollection = collections.find(collection => collection.key === spotlightCollectionFilter);
  const collectionItems = selectedCollection ? selectedCollection.items : [];
  const visible = spotlightGradeFilter === "all" ? collectionItems : collectionItems.filter(item => item.grade === spotlightGradeFilter);
  return `
    ${pageHeader("Student Work Spotlight", "Celebrate creative projects and outstanding classroom work.", true)}
    <section class="student-spotlight-page ${selectedCollection ? "is-gallery" : "is-folders"}">
      ${selectedCollection ? `
        <header class="student-spotlight-page-heading student-spotlight-gallery-hero">
          <span class="student-spotlight-gallery-emblem" aria-hidden="true">
            <img src="assets/student-spotlight-gallery-icon.webp?v=20260913" alt="">
          </span>
          <div class="student-spotlight-gallery-title">
            <span class="feature-kicker">Featured Assignment</span>
            <h2>${escapeHtml(selectedCollection.name)}</h2>
            <p>Celebrating standout ideas, creativity, and classroom success.</p>
          </div>
          <div class="student-spotlight-gallery-count">
            <strong>${collectionItems.length}</strong>
            <span>Featured ${collectionItems.length === 1 ? "Project" : "Projects"}</span>
          </div>
        </header>
        <div class="student-spotlight-search student-spotlight-gallery-toolbar">
          <label class="student-spotlight-gallery-search" for="studentSpotlightSearch">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m15.5 15.5 5 5"></path></svg>
            <span>Search featured work</span>
            <input id="studentSpotlightSearch" type="search" autocomplete="off" value="${escapeHtml(spotlightSearchQuery)}" placeholder="Search by student name, project, description, or grade">
          </label>
          <div class="student-spotlight-filters" role="group" aria-label="Filter featured work by grade">
            ${["all", "2", "3", "4", "5", "6", "7"].map(grade => `<button type="button" class="${spotlightGradeFilter === grade ? "is-active" : ""}" data-action="spotlightGrade" data-grade="${grade}">${grade === "all" ? "All" : `Grade ${grade}`}</button>`).join("")}
          </div>
          <div class="spotlight-toolbar-footer">
            ${authSession?.role === "teacher" ? `<button type="button" class="spotlight-privacy" data-action="toggleSpotlightPrivacy" aria-pressed="${hideTeacherSpotlightLikes}">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v5c0 4.4 3 7.7 7.5 10 4.5-2.3 7.5-5.6 7.5-10V6z"/>${hideTeacherSpotlightLikes ? '<path d="m8.8 11.8 2 2 4.4-4.5"/>' : ""}</svg>
              Hide my likes <span class="spotlight-privacy-track" aria-hidden="true"></span>
            </button>` : ""}
            <small id="studentSpotlightSearchStatus" aria-live="polite">${visible.length} featured ${visible.length === 1 ? "project" : "projects"}.</small>
          </div>
        </div>
        <div class="student-spotlight-grid">
          ${visible.length ? visible.map(renderStudentSpotlightCard).join("") : emptyCard(spotlightGradeFilter === "all" ? "No student work is featured in this assignment yet." : `No Grade ${spotlightGradeFilter} work is featured in this assignment yet.`)}
          <div id="studentSpotlightSearchEmpty" class="empty-card student-spotlight-search-empty" hidden>No featured work matches that search.</div>
        </div>
      ` : `
        <header class="student-spotlight-folder-hero">
          <div class="student-spotlight-folder-hero-copy">
            <span class="feature-kicker">Students Only</span>
            <h2>Assignment Folders</h2>
            <p>Choose an assignment to view its featured student work.</p>
          </div>
          <div class="student-spotlight-stage-art" aria-hidden="true">
            <span class="student-spotlight-stage-beam is-left"></span>
            <span class="student-spotlight-stage-beam is-center"></span>
            <span class="student-spotlight-stage-beam is-right"></span>
            <svg viewBox="0 0 240 150" focusable="false">
              <path class="stage-board-top" d="M47 28h146v8H47z"></path>
              <rect class="stage-board" x="55" y="36" width="130" height="82" rx="4"></rect>
              <path class="stage-board-star" d="m120 54 9 18 20 3-14.5 14 3.5 20-18-9.5-18 9.5 3.5-20L91 75l20-3 9-18Z"></path>
              <path class="stage-board-legs" d="M103 118h8l-17 28h-10l19-28Zm26 0h8l19 28h-10l-17-28Z"></path>
            </svg>
          </div>
        </header>
        <div class="student-spotlight-folder-toolbar">
          <div class="student-spotlight-folder-summary">
            <span aria-hidden="true">&#9733;</span>
            <strong>${collections.length} ${collections.length === 1 ? "assignment" : "assignments"}</strong>
            <b aria-hidden="true">&middot;</b>
            <strong>${published.length} featured ${published.length === 1 ? "project" : "projects"}</strong>
          </div>
          <label class="student-spotlight-folder-search" for="studentSpotlightFolderSearch">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m15.5 15.5 5 5"></path></svg>
            <input id="studentSpotlightFolderSearch" type="search" autocomplete="off" value="${escapeHtml(spotlightFolderSearchQuery)}" placeholder="Search assignment folders">
          </label>
          <small id="studentSpotlightFolderSearchStatus" class="student-spotlight-folder-search-status" aria-live="polite">${collections.length} ${collections.length === 1 ? "folder" : "folders"}.</small>
        </div>
        <div class="student-spotlight-folder-grid">
          ${collections.length ? collections.map(collection => {
            const grades = [...new Set(collection.items.map(item => item.grade))].sort();
            const folderSearchText = `${collection.name} ${grades.map(grade => `grade ${grade}`).join(" ")}`.toLowerCase();
            return `
              <article class="student-spotlight-folder" data-spotlight-folder-search="${escapeHtml(folderSearchText)}">
                ${renderStudentSpotlightFolderCollage(collection)}
                <div class="student-spotlight-folder-details">
                  <span class="student-spotlight-folder-icon" aria-hidden="true"><span></span></span>
                  <div class="student-spotlight-folder-copy">
                    <strong>${escapeHtml(collection.name)}</strong>
                    <small>${collection.items.length} featured ${collection.items.length === 1 ? "project" : "projects"}</small>
                    <span class="student-spotlight-folder-grades">${grades.map(grade => `<span>Grade ${escapeHtml(grade)}</span>`).join("")}</span>
                  </div>
                  <button class="primary-btn student-spotlight-folder-open" type="button" data-action="spotlightCollection" data-collection="${escapeHtml(collection.key)}">Open Gallery</button>
                </div>
              </article>
            `;
          }).join("") : emptyCard("No student work has been featured yet.")}
          <div id="studentSpotlightFolderSearchEmpty" class="empty-card student-spotlight-folder-search-empty" hidden>No assignment folders match that search.</div>
        </div>
      `}
    </section>
  `;
}

function renderRandomActivityCard() {
  const locked = randomActivitySettings.locked;
  const selected = randomActivity && links.some(link => link.id === randomActivity.id && link.active) ? randomActivity : null;
  const selectedIsColtRun = selected && selected.url === COLT_RUN_URL;
  return `
    <section id="randomActivityCard" class="random-activity-card ${locked ? "is-locked" : ""}" aria-label="Random Activity">
      <video class="random-activity-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/random-activity-bg.mp4?v=20260905-optimized1" type="video/mp4">
      </video>
      <span class="feature-kicker">Student Choice</span>
      <h2>Random Activity</h2>
      <p>${locked ? "Currently Locked" : selected ? "Here is an approved activity to try." : "Need help choosing? Let the launchpad pick an approved site."}</p>
      ${locked ? `
        <article class="random-activity-result random-activity-locked">
          <h3>Locked</h3>
          <span>Teacher Controlled</span>
          <p>Please check the classroom board or ask your teacher for directions.</p>
        </article>
      ` : selected ? `
        <article class="random-activity-result">
          <h3>${escapeHtml(selected.title)}</h3>
          <span>${escapeHtml(selected.category)}</span>
          <p>${escapeHtml(selected.instruction)}</p>
        </article>
      ` : ""}
      <div class="random-activity-actions">
        <button class="primary-btn" data-action="randomActivity" ${locked ? "disabled" : ""}>${locked ? "Locked" : selected ? "Pick Again" : "Pick Activity"}</button>
        ${selected && !locked ? `<button class="outline-btn" data-action="${selectedIsColtRun ? "openColtRun" : "open"}" ${selectedIsColtRun ? "" : `data-url="${escapeHtml(selected.url)}"`}>${selectedIsColtRun ? "Play Game" : "Open Site"}</button>` : ""}
      </div>
    </section>
  `;
}

function renderColtCornerPreview() {
  if (!isSignedIn()) {
    return `
      <section class="colt-corner-preview colt-corner-locked">
        <div class="colt-corner-heading">
          <span class="feature-kicker">Protected Class Forum</span>
          <h2>Colt Corner</h2>
          <p>Only approved students and the teacher can view or use the class message board.</p>
          <button class="primary-btn colt-corner-open" data-action="login">Sign In to Colt Corner</button>
        </div>
        <div class="forum-lock" aria-hidden="true">🔒</div>
      </section>
    `;
  }
  const previewThreads = classThreads;
  const topicCount = previewThreads.length;
  const replyCount = previewThreads.reduce((total, thread) => total + getThreadReplies(thread).length, 0);
  const newTopicCount = unreadColtCornerTopics().length;
  const cornerHeading = isTeacher() ? "Colt Corner" : `Grade ${authSession.grade} Colt Corner`;
  const cornerDescription = isTeacher()
    ? "Open a grade's private message board to view topics, responses, and student activity."
    : "Open your grade's private message board to start topics, ask questions, and reply to classmates.";
  return `
    <section class="colt-corner-preview">
      <div class="colt-corner-heading">
        <span class="feature-kicker">${isTeacher() ? "Teacher View" : "Class Forum"}</span>
        <h2>${escapeHtml(cornerHeading)}</h2>
        <p>${escapeHtml(cornerDescription)}</p>
        <div class="colt-corner-stats">
          <span>${escapeHtml(`${topicCount} ${topicCount === 1 ? "Topic" : "Topics"}`)}</span>
          <span>${escapeHtml(`${replyCount} ${replyCount === 1 ? "Reply" : "Replies"}`)}</span>
          <button class="colt-corner-topic-bell" type="button" data-action="openNewColtCornerTopic" aria-label="${newTopicCount ? `Open newest of ${newTopicCount} new Colt Corner ${newTopicCount === 1 ? "topic" : "topics"}` : "No new Colt Corner topics"}" title="${newTopicCount ? "Open newest unread topic" : "No new topics"}">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"></path><path d="M10 21h4"></path></svg>
            ${newTopicCount ? `<b>${newTopicCount > 99 ? "99+" : newTopicCount}</b>` : ""}
          </button>
        </div>
        <button class="primary-btn colt-corner-open" data-action="openColtCorner">Open Colt Corner</button>
        <figure class="colt-corner-banner">
          <video autoplay muted loop playsinline aria-label="Animated Join the Herd Colt Corner banner">
            <source data-src="assets/colt-corner-join-herd.mp4" type="video/mp4">
          </video>
        </figure>
      </div>
      <figure class="colt-corner-graphic">
        <video autoplay muted loop playsinline aria-label="Animated Colt Corner message board logo">
          <source data-src="assets/colt-corner-message-board.mp4" type="video/mp4">
        </video>
      </figure>
    </section>
  `;
}

function renderStudentWebsiteRequest() {
  if (!isSignedIn()) {
    return `
      <section class="student-request-card protected-feature-card">
        <div class="request-heading">
          <span class="feature-kicker">Protected Student Feature</span>
          <h2>Suggest or Report Something</h2>
          <p>Send Mr. Nieves a website suggestion, feature idea, or report a bug or glitch in Classroom Launchpad.</p>
        </div>
        <button class="primary-btn" data-action="login">Launchpad Login</button>
      </section>
    `;
  }
  return `
    <section class="student-request-card student-request-entry-card">
      <div class="request-heading">
        <span class="feature-kicker">Launchpad Feedback</span>
        <h2>Suggest or Report Something</h2>
        <p>Send Mr. Nieves a website suggestion, feature idea, or report a bug or glitch in Classroom Launchpad.</p>
      </div>
      <figure class="request-spirit">
        <video autoplay muted loop playsinline aria-label="Animated Colts school spirit graphic">
          <source data-src="assets/request-spirit.mp4?v=20260730-website-request-art1" type="video/mp4">
        </video>
      </figure>
      <form id="studentRequestForm" class="student-request-form">
        <div class="field">
          <label>Your name</label>
          <input value="${escapeHtml(authSession.name)}" readonly>
        </div>
        <div class="field">
          <label for="requestGrade">Grade</label>
          <input id="requestGrade" autocomplete="off" placeholder="Your grade">
        </div>
        <div class="field request-feedback-type">
          <label for="requestFeedbackType">Type of feedback</label>
          <select id="requestFeedbackType" required>
            <option value="" selected disabled>Choose a feedback type</option>
            ${LAUNCHPAD_FEEDBACK_TYPES.map(type => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("")}
          </select>
        </div>
        <div class="field request-message-field">
          <label for="requestWebsiteName">Website, feature, or issue</label>
          <input id="requestWebsiteName" autocomplete="off" placeholder="Example: a new website, calculator, broken link, bug, or display problem">
        </div>
        <button class="primary-btn" type="submit">Submit Feedback</button>
        <p id="studentRequestMessage" class="request-message" aria-live="polite"></p>
      </form>
    </section>
  `;
}

function renderColtCorner() {
  if (!isSignedIn()) {
    return `
      <section class="auth-card">
        <span class="feature-kicker">Protected Class Forum</span>
        <h2>Sign in to open Colt Corner</h2>
        <p>The message board is available only to approved students and the teacher.</p>
        <button class="primary-btn" data-action="login">Launchpad Login</button>
      </section>
    `;
  }
  const visibleThreads = visibleColtCornerThreads();
  const activeGrade = isTeacher() ? teacherColtCornerGrade : String(authSession.grade || "");
  return `
    <section class="colt-corner-card ${!isTeacher() ? "student-colt-corner" : ""}">
      ${isTeacher() ? renderColtCornerGradeTabs() : `
        <div class="colt-corner-grade-scope" role="status">
          <strong>Grade ${escapeHtml(activeGrade)} Colt Corner</strong>
          <span>Only Grade ${escapeHtml(activeGrade)} students and Mr. Nieves can see these topics and replies.</span>
        </div>
      `}
      ${renderForumProfileEditor(true)}
      ${renderThreadTable(visibleThreads)}
      <div class="colt-corner-heading">
        <span class="feature-kicker">Class Forum</span>
        <h2>Start a New Topic</h2>
        <p>Start a school-appropriate conversation, ask a question, or respond respectfully to a classmate.</p>
        <section class="forum-rules-card" aria-label="Colt Corner forum rules">
          <h3>Forum Rules</h3>
          <ol>
            <li>Be respectful and kind.</li>
            <li>Keep every message school appropriate.</li>
            <li>Welcome everyone—no friends-only topics.</li>
            <li>Keep classmates’ crushes and dating lives private.</li>
            <li>Never share personal information.</li>
            <li>Do not post outside links or usernames.</li>
            <li>No bullying, threats, spam, or repeated posts.</li>
            <li>No asking for, sharing, or selling test or quiz answers. Ask for study help or practice instead.</li>
            <li>No arranging buying, selling, or trading things at school through Colt Corner.</li>
          </ol>
          <p class="forum-moderation-note">
            Colt Assistant checks each draft before posting. If something needs a change, you receive private instructions and can edit and try again. Serious safety concerns go privately to Mr. Nieves.
          </p>
        </section>
        ${isTeacher() ? `<div class="forum-energy" aria-hidden="true"><span class="home-header-energy"><svg viewBox="0 0 240 30" preserveAspectRatio="none" focusable="false">${renderHeaderEnergyPaths()}</svg></span></div>` : ""}
      </div>
      <form id="threadForm" class="thread-form">
        <div class="field">
          <label>Name</label>
          <input value="${escapeHtml(authSession.name)}" readonly>
        </div>
        <div class="field">
          <label>Grade</label>
          <input value="${escapeHtml(isTeacher() ? "Teacher" : authSession.grade)}" readonly>
        </div>
        <div class="field">
          <label for="threadTitle">Topic title</label>
          <input id="threadTitle" autocomplete="off" maxlength="80" placeholder="What should the topic be called?">
        </div>
        <div class="field">
          <label for="threadBody">First post</label>
          <textarea id="threadBody" maxlength="360" placeholder="Start the conversation with a school-appropriate question or idea"></textarea>
        </div>
        ${isTeacher() ? `
          <fieldset class="colt-corner-grade-targets">
            <legend>Share this topic with</legend>
            <p>Each selected grade receives a separate topic and separate replies.</p>
            <div>
              ${["4", "5", "6", "7"].map(grade => `
                <label>
                  <input type="checkbox" name="threadGrade" value="${grade}" ${grade === teacherColtCornerGrade ? "checked" : ""}>
                  Grade ${grade}
                </label>
              `).join("")}
            </div>
          </fieldset>
        ` : ""}
        <button class="primary-btn" type="submit">Start Topic</button>
        ${isTeacher() ? '<div id="threadStatus" class="request-message colt-assistant-moderation-feedback" aria-live="assertive"></div>' : ""}
      </form>
      ${!isTeacher() ? `<div class="student-topic-feedback">
        ${pendingModeration.length ? `
          <p class="colt-corner-pending-note" role="status">
            ${pendingModeration.length} ${pendingModeration.length === 1 ? "message is" : "messages are"} waiting for Mr. Nieves to review.
          </p>
        ` : ""}
        <div id="threadStatus" class="request-message colt-assistant-moderation-feedback" aria-live="assertive"></div>
        <small class="corner-check-privacy">Colt Assistant checks drafts using Cloudflare Workers AI. Revision guidance is private to you, never a reply in the topic.</small>
      </div>${renderStudentForumEnergy()}` : ""}
      <figure class="colt-corner-banner thread-form-banner">
        <video autoplay muted loop playsinline aria-label="Animated Join the Herd Colt Corner banner">
          <source data-src="assets/colt-corner-join-herd.mp4" type="video/mp4">
        </video>
      </figure>
    </section>
  `;
}

function renderColtCornerPage() {
  const subtitle = isTeacher()
    ? `Managing Grade ${teacherColtCornerGrade} discussions.`
    : isApprovedStudent()
      ? `Your private Grade ${authSession.grade} discussion board.`
      : "Start topics and reply to classmates.";
  return `
    ${pageHeader("Colt Corner", subtitle, true)}
    ${renderColtCorner()}
  `;
}

function renderThreadTable(threads) {
  const pages = Math.max(1, Math.ceil(threads.length / COLT_CORNER_TOPICS_PER_PAGE));
  coltCornerTopicPage = Math.min(pages, Math.max(1, Math.floor(Number(coltCornerTopicPage) || 1)));
  const start = (coltCornerTopicPage - 1) * COLT_CORNER_TOPICS_PER_PAGE;
  const pageThreads = threads.slice(start, start + COLT_CORNER_TOPICS_PER_PAGE);
  const pager = location => {
    if (pages <= 1) return "";
    const page = coltCornerTopicPage;
    const numbers = [...new Set([1, pages, ...Array.from({ length: 5 }, (_, i) => page - 2 + i).filter(n => n > 0 && n <= pages)])].sort((a, b) => a - b);
    const button = (target, label, content) => `<button type="button" data-action="coltCornerTopicPage" data-page="${target}" aria-label="${label}"${target === page ? ' aria-current="page"' : ""}>${content}</button>`;
    return `<nav class="thread-reply-pages" aria-label="Topic pages ${location}"><span>Page:</span>${page > 1 ? button(page - 1, "Previous page", "‹") : ""}${numbers.map((n, i) => `${i && n > numbers[i - 1] + 1 ? '<span aria-hidden="true">…</span>' : ""}${button(n, `Page ${n}`, n)}`).join("")}${page < pages ? button(page + 1, "Next page", "›") : ""}</nav>`;
  };
  return `
    <section class="thread-list" aria-label="Colt Corner topics">
      <div class="thread-list-topbar"><h2 class="thread-list-heading" tabindex="-1">Class Topics</h2>${pager("top")}</div>
      <div class="thread-row thread-head">
        <span>Topic</span>
        <span>Started By</span>
        <span>Replies</span>
        <span>Last Post</span>
      </div>
      ${threads.length ? pageThreads.map(renderThreadRow).join("") : emptyCard("No topics yet. Start Colt Corner with the first one.")}
      ${pager("bottom")}
    </section>
  `;
}

function renderThreadRow(thread) {
  const unreadActivity = teacherCornerUnreadCount(thread);
  const lastPost = getThreadLastPost(thread);
  const replyCount = getThreadReplies(thread).length;
  const lastDate = formatShortDate(lastPost.createdAt || thread.createdAt);
  return `
    <button class="thread-row" data-action="openThread" data-id="${thread.id}">
      <span class="thread-topic">${escapeHtml(thread.title)}${unreadActivity ? `<small class="corner-unread-topic">${unreadActivity} new ${unreadActivity === 1 ? "post" : "posts"}</small>` : ""}</span>
      <span>${escapeHtml(thread.studentName)}<small>${escapeHtml(forumRoleLabel(thread.grade))}</small></span>
      <span class="thread-replies">${replyCount}</span>
      <span>${lastDate ? escapeHtml(lastDate) : "New"}<small>${escapeHtml(lastPost.studentName || thread.studentName)}</small></span>
    </button>
  `;
}

function renderThreadTopicHeading(thread) {
  const started = formatShortDate(thread.createdAt);
  return `<header class="forum-topic-heading"><h2>${escapeHtml(thread.title)}</h2>${started ? `<time>Posted ${escapeHtml(started)}</time>` : ""}</header>`;
}

function threadReplyPageData(thread) {
  const replies = getThreadReplies(thread);
  const pages = Math.max(1, Math.ceil(replies.length / THREAD_REPLIES_PER_PAGE));
  const page = Math.max(1, Math.min(pages, Math.floor(Number(threadReplyPages.get(thread.id)) || 1)));
  threadReplyPages.set(thread.id, page);
  const start = (page - 1) * THREAD_REPLIES_PER_PAGE;
  return { replies, pages, page, start, visible: replies.slice(start, start + THREAD_REPLIES_PER_PAGE) };
}

function renderThreadReplyPager(thread, location) {
  const { pages, page } = threadReplyPageData(thread);
  if (pages <= 1) return "";
  const numbers = [...new Set([1, pages, ...Array.from({ length: 5 }, (_, i) => page - 2 + i).filter(n => n > 0 && n <= pages)])].sort((a, b) => a - b);
  const button = (target, label, content) => `<button type="button" data-action="threadReplyPage" data-thread-id="${escapeHtml(thread.id)}" data-page="${target}" aria-label="${label}"${target === page ? ' aria-current="page"' : ""}>${content}</button>`;
  return `<nav class="thread-reply-pages" aria-label="Reply pages ${location}"><span>Page:</span>${page > 1 ? button(page - 1, "Previous page", "‹") : ""}${numbers.map((n, i) => `${i && n > numbers[i - 1] + 1 ? '<span aria-hidden="true">…</span>' : ""}${button(n, `Page ${n}`, n)}`).join("")}${page < pages ? button(page + 1, "Next page", "›") : ""}</nav>`;
}

function refreshThreadReplyTopPager(thread) {
  const top = document.querySelector(".thread-top-pages");
  if (top) top.innerHTML = renderThreadReplyPager(thread, "top");
}

function renderThreadReplyList(thread) {
  const { replies, pages, page, start, visible } = threadReplyPageData(thread);
  const footer = `<div class="thread-bottom-navigation">
    ${page < pages ? `<button type="button" class="thread-next-page" data-action="threadReplyPage" data-thread-id="${escapeHtml(thread.id)}" data-page="${page + 1}">Next Page »</button>` : ""}
    ${renderThreadReplyPager(thread, "bottom")}
    <button type="button" class="thread-return-board" data-action="back">Return to Board</button>
  </div>`;
  return `<div class="forum-reply-heading" tabindex="-1"><h3>${escapeHtml(`${replies.length} ${replies.length === 1 ? "Reply" : "Replies"}`)}</h3><span>Classmates in this grade only</span></div>${visible.length ? visible.map((reply,index)=>renderThreadReply(reply,start+index+1)).join("") : emptyCard("No replies yet. Ask the first question or add a helpful response.")}${footer}`;
}

function renderThreadDetail(threadId) {
  if (!isSignedIn()) {
    return `
      ${pageHeader("Colt Corner", "Approved student login required", true)}
      ${renderColtCorner()}
    `;
  }
  const thread = classThreads.find(item => item.id === threadId);
  if (!thread) {
    return `
      ${pageHeader("Colt Corner", "Topic not found", true)}
      ${emptyCard("That topic could not be found.")}
    `;
  }
  const replies = getThreadReplies(thread);
  return `
    ${pageHeader("Colt Corner", "", true)}
    <div class="thread-navigation-row"><nav class="thread-quick-links" aria-label="Thread navigation">
      <button type="button" data-action="back">Return</button><span aria-hidden="true">·</span><button type="button" data-action="threadJumpBottom">Jump to Bottom</button>
    </nav><div class="thread-top-pages">${renderThreadReplyPager(thread, "top")}</div></div>
    <section class="thread-detail-card forum-thread-view">
      <div class="forum-thread-titlebar">
        <span>Grade ${escapeHtml(coltCornerAudienceGrade(thread) || authSession.grade || "—")} Discussion</span>
        <strong>${escapeHtml(`${replies.length} ${replies.length === 1 ? "Reply" : "Replies"}`)}</strong>
      </div>
      <article class="thread-starter forum-post forum-post-starter">
        ${renderForumAuthor(thread, "Topic Starter")}
        <div class="forum-post-content">
          ${renderThreadTopicHeading(thread)}
          <p class="forum-post-message">${escapeHtml(thread.body)}</p>
        </div>
      </article>
      <section class="thread-reply-list" aria-label="Thread replies">
        ${renderThreadReplyList(thread)}
      </section>
      ${renderForumProfileEditor(true)}
      <form id="replyForm" class="reply-form forum-reply-composer" data-thread-id="${thread.id}">
        <div class="forum-reply-identity">
          ${renderForumAvatar(authSession.name, authSession.avatarUrl, "forum-reply-avatar", authSession.profileFrame)}
          <div>
            <span class="feature-kicker">Replying As</span>
            <strong>${escapeHtml(authSession.name)}</strong>
            <small>${escapeHtml(isTeacher() ? "Teacher" : `Grade ${authSession.grade}`)}</small>
          </div>
        </div>
        <div class="field">
          <label for="replyMessage">Add your reply</label>
          <textarea id="replyMessage" maxlength="320" placeholder="Write a respectful question or response"></textarea>
        </div>
        <button class="primary-btn" type="submit">Post Reply</button>
        ${!isTeacher() && pendingModeration.length ? `
          <p class="colt-corner-pending-note" role="status">
            ${pendingModeration.length} ${pendingModeration.length === 1 ? "message is" : "messages are"} waiting for Mr. Nieves to review.
          </p>
        ` : ""}
        <div id="replyStatus" class="request-message colt-assistant-moderation-feedback" aria-live="assertive"></div>
        <small class="corner-check-privacy">Revision guidance appears privately here, not in the discussion. Drafts are checked using Cloudflare Workers AI.</small>
      </form>
    </section>
  `;
}

function renderThreadReply(reply, position = 1) {
  const submitted = formatShortDate(reply.createdAt);
  return `
    <article class="thread-reply-post forum-post">
      ${renderForumAuthor(reply, String(reply.grade || "").toLowerCase() === "teacher" ? "Moderator" : "Classmate")}
      <div class="forum-post-content">
        <header class="forum-post-meta">
          <span>Reply #${escapeHtml(String(position))}</span>
          ${submitted ? `<time>${escapeHtml(submitted)}</time>` : ""}
        </header>
        <p class="forum-post-message">${escapeHtml(reply.message)}</p>
      </div>
    </article>
  `;
}
function categoryCard(category) {
  const count = links.filter(link => link.active && link.category === category).length;
  return `
    <button class="category-card" data-action="category" data-category="${escapeHtml(category)}">
      <img class="category-card-bg category-static-art" src="assets/category-colt-silhouette.jpg?v=20261031-charcoal-v1" alt="" aria-hidden="true" loading="lazy" decoding="async" width="2172" height="724">
      <span class="card-icon">${categoryIcons[category] || "•"}</span>
      <span class="category-copy">
        <span class="category-title">${escapeHtml(category)}</span>
        <span class="category-count">${escapeHtml(`${count} links`)}</span>
      </span>
      <span class="card-arrow">›</span>
    </button>
  `;
}

function renderCategory(category) {
  const visibleLinks = links
    .filter(link => link.active && link.category === category)
    .sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), undefined, { sensitivity: "base" }));
  const sectionColtsLogo = category === "Creative Projects"
    ? "assets/creative-projects-colts-logo.mp4"
    : "assets/section-colts-logo.mp4?v=20260905-optimized1";

  return `
    ${categoryTopbar()}
    ${category === "Typing Practice" ? renderTypingFeature() : ""}
    ${category === "Social Studies & Science" ? renderSocialScienceFeature() : ""}
    ${category === "Computer Skills" ? renderComputerSkillsFeature() : ""}
    ${category === "Review Games" ? renderReviewGamesFeature() : ""}
    ${category === "Logic Games" ? renderLogicGamesFeature() : ""}
    ${category === "Creative Projects" ? renderCreativeProjectsFeature() : ""}
    ${category === "Class Videos" ? renderClassVideosFeature() : ""}
    <section class="category-content">
      <section class="link-list">
        <div class="category-link-search">
          <label for="categoryLinkSearch">Search ${escapeHtml(category)}</label>
          <input id="categoryLinkSearch" type="search" autocomplete="off" value="${escapeHtml(categorySearchQuery)}" placeholder="Search websites in this category">
          <small id="categoryLinkSearchStatus" aria-live="polite">${visibleLinks.length} ${visibleLinks.length === 1 ? "website" : "websites"}.</small>
        </div>
        ${visibleLinks.length ? visibleLinks.map(renderStudentLink).join("") : emptyCard("No active links are available in this category.")}
        <div id="categoryLinkSearchEmpty" class="empty-card category-link-search-empty" hidden>No websites match that search.</div>
      </section>
      <aside class="section-colts-art ${category === "Creative Projects" ? "creative-projects-colts-art" : ""}" aria-label="St. Cletus Colts graphic">
        <video autoplay muted loop playsinline aria-label="Animated St. Cletus Colts logo">
          <source data-src="${sectionColtsLogo}" type="video/mp4">
        </video>
      </aside>
    </section>
  `;
}

function renderTypingFeature() {
  return `
    <section class="category-feature typing-feature">
      <div class="feature-copy">
        <span class="feature-kicker">Keyboard Lab</span>
        <h2>Typing Practice</h2>
        <p>Accuracy • Speed • Focus</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Typing practice animation">
        <source data-src="assets/typing-practice-feature.mp4" type="video/mp4">
      </video>
      <figure class="typing-keyboard-art">
        <video autoplay muted loop playsinline aria-label="Illuminated keyboard animation">
          <source data-src="assets/typing-keyboard-art.mp4" type="video/mp4">
        </video>
      </figure>
    </section>
  `;
}

function renderSocialScienceFeature() {
  return `
    <section class="category-feature social-science-feature">
      <video class="feature-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/social-studies-science-background.mp4" type="video/mp4">
      </video>
      <div class="feature-copy">
        <span class="feature-kicker">Explore Lab</span>
        <h2>Social Studies & Science</h2>
        <p>Maps • Nature • Discovery</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Social studies and science animation">
        <source data-src="assets/social-studies-science-feature.mp4" type="video/mp4">
      </video>
    </section>
  `;
}

function renderComputerSkillsFeature() {
  return `
    <section class="category-feature computer-skills-feature">
      <video class="feature-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/computer-skills-background.mp4" type="video/mp4">
      </video>
      <div class="feature-copy">
        <span class="feature-kicker">Tech Lab</span>
        <h2>Computer Skills</h2>
        <p>Safety • Design • Digital Tools</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Computer skills animation">
        <source data-src="assets/computer-skills-feature.mp4" type="video/mp4">
      </video>
    </section>
  `;
}

function renderReviewGamesFeature() {
  return `
    <section class="category-feature review-games-feature">
      <video class="feature-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/review-games-background.mp4" type="video/mp4">
      </video>
      <div class="feature-copy">
        <span class="feature-kicker">Game Lab</span>
        <h2>Review Games</h2>
        <p>Practice • Recall • Challenge</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Review games animation">
        <source data-src="assets/review-games-feature.mp4" type="video/mp4">
      </video>
    </section>
  `;
}

function renderLogicGamesFeature() {
  return `
    <section class="category-feature logic-games-feature">
      <video class="feature-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/logic-games-background.mp4" type="video/mp4">
      </video>
      <div class="feature-copy">
        <span class="feature-kicker">Logic Lab</span>
        <h2>Logic Games</h2>
        <p>Puzzles • Strategy • Problem Solving</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Logic games animation">
        <source data-src="assets/logic-games-feature.mp4" type="video/mp4">
      </video>
    </section>
  `;
}

function renderCreativeProjectsFeature() {
  return `
    <section class="category-feature creative-projects-feature">
      <video class="feature-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/creative-projects-background.mp4" type="video/mp4">
      </video>
      <div class="feature-copy">
        <span class="feature-kicker">Creation Studio</span>
        <h2>Creative Projects</h2>
        <p>Design • Build • Share</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Creative projects animation">
        <source data-src="assets/creative-projects-feature.mp4" type="video/mp4">
      </video>
    </section>
  `;
}

function renderClassVideosFeature() {
  return `
    <section class="category-feature class-videos-feature">
      <video class="feature-bg-video" autoplay muted loop playsinline aria-hidden="true">
        <source data-src="assets/class-videos-background.mp4" type="video/mp4">
      </video>
      <div class="feature-copy">
        <span class="feature-kicker">Video Library</span>
        <h2>Class Videos</h2>
        <p>Watch • Learn • Reflect</p>
      </div>
      <video class="feature-media" autoplay muted loop playsinline aria-label="Class videos animation">
        <source data-src="assets/class-videos-feature.mp4" type="video/mp4">
      </video>
    </section>
  `;
}

function renderStudentLink(link) {
  const isColtRun = link.url === COLT_RUN_URL;
  const searchText = `${link.title || ""} ${link.instruction || ""} ${link.category || ""}`.toLowerCase();
  return `
    <article class="link-card" data-category-link-search="${escapeHtml(searchText)}">
      <h3>${escapeHtml(link.title)}</h3>
      <p class="instruction">${escapeHtml(link.instruction)}</p>
      <p class="meta">${escapeHtml(link.category)}</p>
      <div class="actions">
        ${window.MyLaunchpad.star(`link:${link.id}`)}
        <button class="primary-btn" data-action="${isColtRun ? "openColtRun" : "open"}" ${isColtRun ? "" : `data-url="${escapeHtml(link.url)}"`}>${isColtRun ? "▶ Play Game" : "↗ Open Site"}</button>
      </div>
    </article>
  `;
}

function emptyCard(message) {
  return `<div class="empty-card"><p>${escapeHtml(message)}</p></div>`;
}

function renderColtRun() {
  return `
    ${coltRunTopbar()}
    <section class="colt-run-shell" aria-label="Colt Run game">
      <div class="colt-run-topline">
        <div class="colt-run-title-block">
          <span class="feature-kicker">Logic Games</span>
          <h2 class="colt-run-art-title">
            <img src="assets/colt-run-title-art.webp?v=20260913" alt="Colt Run">
          </h2>
          <p>Reach the finish flag before time runs out.</p>
          <div class="colt-run-difficulty" role="group" aria-label="Difficulty">
            <button type="button" data-colt-run="difficulty" data-difficulty="easy">Easy</button>
            <button type="button" data-colt-run="difficulty" data-difficulty="medium">Medium</button>
            <button type="button" data-colt-run="difficulty" data-difficulty="hard">Hard</button>
            <button type="button" data-colt-run="difficulty" data-difficulty="veryHard">Very Hard</button>
            <button type="button" data-colt-run="difficulty" data-difficulty="impossible">Impossible</button>
          </div>
        </div>
        <div class="colt-run-hanging-banner" aria-hidden="true">
          <img src="assets/colt-run-header-banner.png?v=20260913-fabric-banner1" alt="">
        </div>
        <div class="colt-run-stats" aria-label="Game stats">
          <span><i aria-hidden="true">&#9873;</i> Level <strong id="coltRunLevel">1</strong></span>
          <span><i aria-hidden="true">&#9203;</i> Time <strong id="coltRunTime">0.0</strong></span>
          <span><i aria-hidden="true">&#9673;</i> Coins <strong id="coltRunScore">0</strong></span>
        </div>
      </div>
      <div class="colt-run-stage">
        <div id="coltRunCharacterSelect" class="colt-run-character-select" aria-label="Choose character">
          <div class="colt-run-character-panel">
            <div class="colt-run-character-heading">
              <div>
                <span>Get Ready</span>
                <h3>Choose Your Runner</h3>
              </div>
              <p>Learn the controls, then pick a character to begin.</p>
            </div>
            <section class="colt-run-how-to-play" aria-labelledby="coltRunHowToPlayTitle">
              <div class="colt-run-how-to-play-title">
                <span aria-hidden="true">?</span>
                <div>
                  <h4 id="coltRunHowToPlayTitle">How to Play</h4>
                  <p>Run, jump, and reach the finish flag before time runs out.</p>
                </div>
              </div>
              <div class="colt-run-control-grid">
                <div class="colt-run-control-card">
                  <span class="colt-run-control-number">1</span>
                  <div>
                    <strong>Move</strong>
                    <span class="colt-run-key-row">
                      <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
                      <em>or</em>
                      <kbd>&larr;</kbd><kbd>&rarr;</kbd>
                    </span>
                  </div>
                </div>
                <div class="colt-run-control-card">
                  <span class="colt-run-control-number">2</span>
                  <div>
                    <strong>Jump</strong>
                    <span class="colt-run-key-row">
                      <kbd class="is-wide">Space</kbd>
                      <em>or</em>
                      <kbd>&uarr;</kbd>
                    </span>
                  </div>
                </div>
                <div class="colt-run-control-card">
                  <span class="colt-run-control-number">3</span>
                  <div>
                    <strong>Reach the Flag</strong>
                    <small>Beat the clock to finish.</small>
                  </div>
                </div>
                <div class="colt-run-control-card">
                  <span class="colt-run-control-number">4</span>
                  <div>
                    <strong>Return</strong>
                    <span class="colt-run-key-row"><kbd>B</kbd><small>Back to Launchpad</small></span>
                  </div>
                </div>
              </div>
            </section>
            <div class="colt-run-character-grid">
              <button type="button" data-colt-run="character" data-character="colt">
                <canvas id="coltRunSelectColt" width="600" height="400" aria-hidden="true"></canvas>
                <span class="colt-run-character-name">Colt</span>
              </button>
              <button type="button" data-colt-run="character" data-character="mrNieves">
                <canvas id="coltRunSelectMrNieves" width="600" height="400" aria-hidden="true"></canvas>
                <span class="colt-run-character-name">Mr. Nieves</span>
              </button>
              <button type="button" data-colt-run="character" data-character="mrsLevandoske">
                <canvas id="coltRunSelectMrsLevandoske" width="600" height="400" aria-hidden="true"></canvas>
                <span class="colt-run-character-name">Mrs. Levandoske</span>
              </button>
              <button type="button" data-colt-run="character" data-character="mrsTrittel">
                <canvas id="coltRunSelectMrsTrittel" width="600" height="400" aria-hidden="true"></canvas>
                <span class="colt-run-character-name">Mrs. Trittel</span>
              </button>
              <button type="button" data-colt-run="character" data-character="mrsKoch">
                <canvas id="coltRunSelectMrsKoch" width="600" height="400" aria-hidden="true"></canvas>
                <span class="colt-run-character-name">Mrs. Koch</span>
              </button>
            </div>
          </div>
        </div>
        <canvas id="coltRunCanvas" class="colt-run-canvas" width="1280" height="720" tabindex="0" aria-label="Colt Run platform game"></canvas>
        <button class="colt-run-fullscreen-toggle" type="button" data-colt-run="fullscreen">Exit Fullscreen</button>
        <div class="colt-run-touch" aria-label="Touch controls">
          <div class="colt-run-joystick" data-colt-joystick aria-label="Move" role="application">
            <div class="colt-run-joystick-ring">
              <div class="colt-run-joystick-knob"></div>
            </div>
          </div>
          <button class="colt-run-touch-btn colt-run-touch-jump" type="button" data-colt-key="jump" aria-label="Jump">Jump</button>
        </div>
      </div>
      <div class="colt-run-footer">
        <div class="colt-run-status-panel" role="status" aria-live="polite">
          <img src="assets/st-cletus-crest.png?v=20260913-colt-run-redesign1" alt="" aria-hidden="true">
          <div>
            <span>Game Status</span>
            <p id="coltRunStatus">Choose a runner to begin.</p>
          </div>
        </div>
        <div class="colt-run-actions">
          <div class="colt-run-volume" aria-label="Game audio volume">
            <button id="coltRunMusicToggle" class="colt-run-volume-btn" type="button" data-colt-run="musicToggle" aria-label="Turn game audio off"></button>
            <input id="coltRunMusicVolume" class="colt-run-volume-slider" type="range" min="0" max="100" step="1" value="42" aria-label="Game audio volume">
          </div>
          <button class="outline-btn" type="button" data-colt-run="fullscreen">⛶ Fullscreen</button>
          <button class="outline-btn" type="button" data-colt-run="characterSelect">Character</button>
          <button class="outline-btn" type="button" data-colt-run="leaderboard">Leaderboard</button>
          <button id="coltRunLeaderboardPromptToggle" class="outline-btn" type="button" data-colt-run="leaderboardPrompts" aria-pressed="true">Leaderboard Popups: On</button>
          <button class="outline-btn" type="button" data-colt-run="restart">Restart</button>
          <button id="coltRunNextLevel" class="primary-btn" type="button" data-colt-run="new" disabled>Next Level</button>
          <button class="outline-btn" type="button" data-colt-run="back" aria-keyshortcuts="B">Back (B)</button>
        </div>
      </div>
      <div id="coltRunLeaderboard" class="colt-run-leaderboard" hidden>
        <section class="colt-run-leaderboard-panel" aria-label="Colt Run leaderboard">
          <div class="colt-run-leaderboard-header">
            <h3>Coin Leaderboard</h3>
            <button class="outline-btn colt-run-leaderboard-back" type="button" data-colt-run="closeLeaderboard">Close</button>
          </div>
          <div id="coltRunLeaderboardBody" class="colt-run-leaderboard-body"></div>
          <form id="coltRunLeaderboardForm" class="colt-run-name-form" hidden>
            <label for="coltRunPlayerName">Top 10 run! Enter your name.</label>
            <div>
              <input id="coltRunPlayerName" type="text" maxlength="16" autocomplete="off" placeholder="Name">
              <button class="primary-btn" type="submit">Save</button>
            </div>
          </form>
        </section>
      </div>
    </section>
  `;
}

function stopColtRunGame() {
  if (coltRunGame && typeof coltRunGame.stop === "function") coltRunGame.stop();
  coltRunGame = null;
}

function startColtRunGame() {
  const canvas = document.getElementById("coltRunCanvas");
  if (!canvas) return;
  const shell = canvas.closest(".colt-run-shell");
  const stage = canvas.closest(".colt-run-stage");
  // Fullscreen only the 16:9 game stage. Fullscreening the entire shell can
  // clip the top of the game on shorter lab monitors when the controls wrap.
  const fullscreenTarget = stage || shell;
  const fullscreenButtons = shell ? Array.from(shell.querySelectorAll('[data-colt-run="fullscreen"]')) : [];
  const ctx = canvas.getContext("2d");
  const gameViewportWidth = 960;
  const gameViewportHeight = 540;
  const renderScaleX = canvas.width / gameViewportWidth;
  const renderScaleY = canvas.height / gameViewportHeight;
  ctx.setTransform(renderScaleX, 0, 0, renderScaleY, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const backgroundVignette = ctx.createRadialGradient(
    gameViewportWidth * 0.5,
    gameViewportHeight * 0.45,
    gameViewportHeight * 0.12,
    gameViewportWidth * 0.5,
    gameViewportHeight * 0.45,
    gameViewportHeight * 0.78
  );
  backgroundVignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  backgroundVignette.addColorStop(1, "rgba(0, 0, 0, 0.32)");
  const fallbackSkyGradient = ctx.createLinearGradient(0, 0, 0, gameViewportHeight);
  fallbackSkyGradient.addColorStop(0, "#101014");
  fallbackSkyGradient.addColorStop(0.55, "#211017");
  fallbackSkyGradient.addColorStop(1, "#08080a");
  const levelNode = document.getElementById("coltRunLevel");
  const timeNode = document.getElementById("coltRunTime");
  const scoreNode = document.getElementById("coltRunScore");
  const statusNode = document.getElementById("coltRunStatus");
  const nextLevelButton = document.getElementById("coltRunNextLevel");
  const leaderboardPanel = document.getElementById("coltRunLeaderboard");
  const leaderboardBody = document.getElementById("coltRunLeaderboardBody");
  const leaderboardForm = document.getElementById("coltRunLeaderboardForm");
  const leaderboardNameInput = document.getElementById("coltRunPlayerName");
  const leaderboardPromptToggle = document.getElementById("coltRunLeaderboardPromptToggle");
  const leaderboardStorageKey = "coltRunCoinLeaderboardV1";
  const leaderboardMigrationKey = "coltRunSharedLeaderboardMigratedV1";
  const leaderboardPromptsStorageKey = "coltRunLeaderboardPromptsV1";
  let leaderboardPromptsEnabled = localStorage.getItem(leaderboardPromptsStorageKey) !== "off";
  const characterSelectPanel = document.getElementById("coltRunCharacterSelect");
  const characterButtons = shell ? Array.from(shell.querySelectorAll("[data-character]")) : [];
  const selectColtCanvas = document.getElementById("coltRunSelectColt");
  const selectMrNievesCanvas = document.getElementById("coltRunSelectMrNieves");
  const selectMrsLevandoskeCanvas = document.getElementById("coltRunSelectMrsLevandoske");
  const selectMrsTrittelCanvas = document.getElementById("coltRunSelectMrsTrittel");
  const selectMrsKochCanvas = document.getElementById("coltRunSelectMrsKoch");
  const characterStorageKey = "coltRunCharacterV1";
  const characterNames = {
    colt: "Colt",
    mrNieves: "Mr. Nieves",
    mrsLevandoske: "Mrs. Levandoske",
    mrsTrittel: "Mrs. Trittel",
    mrsKoch: "Mrs. Koch"
  };
  let selectedCharacter = localStorage.getItem(characterStorageKey);
  if (!characterNames[selectedCharacter]) selectedCharacter = "colt";
  let characterSelectOpen = true;
  let initialCharacterSelectionPending = true;
  let deathStatusText = "";
  const runnerSelectionStatusText = "Choose a runner to begin. Reach the flag before time runs out.";
  const selectedRunnerStatusText = () => `${characterNames[selectedCharacter]} selected. Reach the flag before time runs out.`;
  const syncGameStatus = () => {
    statusNode.textContent = characterSelectOpen || initialCharacterSelectionPending
      ? runnerSelectionStatusText
      : deathStatusText || selectedRunnerStatusText();
  };
  const difficultyStorageKey = "coltRunDifficultyV1";
  const difficultyModes = {
    easy: {
      label: "Easy",
      platformGapScale: 0.86,
      platformGapBonus: -14,
      rockIntervalMultiplier: 1.36,
      showerIntervalMultiplier: 1.28,
      rockSpeedMultiplier: 0.78,
      activeRockBonus: -1,
      maxActiveRocks: 5,
      doubleDropMultiplier: 0.55,
      maxDrops: 1,
      forwardCooldown: 920,
      playerSpeedMultiplier: 1,
      jumpPowerMultiplier: 1,
      gravityMultiplier: 1,
      levelTimeMultiplier: 1,
      challengePlatformChance: 0.03,
      smallPlatformChance: 0,
      platformWidthScale: 1,
      verticalVariationChance: 0.38,
      verticalRiseMin: 14,
      verticalRiseMax: 44,
      verticalDropMin: 16,
      verticalDropMax: 52,
      largeDropChance: 0.04,
      largeDropMin: 58,
      largeDropMax: 72,
      downwardGapReward: 0.2
    },
    medium: {
      label: "Medium",
      platformGapScale: 1,
      platformGapBonus: 0,
      rockIntervalMultiplier: 1,
      showerIntervalMultiplier: 1,
      rockSpeedMultiplier: 1,
      activeRockBonus: 0,
      maxActiveRocks: 7,
      doubleDropMultiplier: 1,
      maxDrops: 2,
      forwardCooldown: 720,
      playerSpeedMultiplier: 1,
      jumpPowerMultiplier: 1,
      gravityMultiplier: 1,
      levelTimeMultiplier: 1,
      challengePlatformChance: 0.06,
      smallPlatformChance: 0,
      platformWidthScale: 1,
      verticalVariationChance: 0.56,
      verticalRiseMin: 16,
      verticalRiseMax: 56,
      verticalDropMin: 18,
      verticalDropMax: 70,
      largeDropChance: 0.1,
      largeDropMin: 72,
      largeDropMax: 94,
      downwardGapReward: 0.28
    },
    hard: {
      label: "Hard",
      platformGapScale: 1.14,
      platformGapBonus: 18,
      rockIntervalMultiplier: 0.68,
      showerIntervalMultiplier: 0.78,
      rockSpeedMultiplier: 1.22,
      activeRockBonus: 2,
      maxActiveRocks: 9,
      doubleDropMultiplier: 1.45,
      maxDrops: 3,
      forwardCooldown: 560,
      playerSpeedMultiplier: 1,
      jumpPowerMultiplier: 1,
      gravityMultiplier: 1,
      levelTimeMultiplier: 1,
      challengePlatformChance: 0.12,
      smallPlatformChance: 0.12,
      platformWidthScale: 1,
      verticalVariationChance: 0.72,
      verticalRiseMin: 18,
      verticalRiseMax: 68,
      verticalDropMin: 22,
      verticalDropMax: 86,
      largeDropChance: 0.18,
      largeDropMin: 88,
      largeDropMax: 116,
      downwardGapReward: 0.34
    },
    veryHard: {
      label: "Very Hard",
      platformGapScale: 1.2,
      platformGapBonus: 28,
      rockIntervalMultiplier: 0.52,
      showerIntervalMultiplier: 0.64,
      rockSpeedMultiplier: 1.38,
      activeRockBonus: 4,
      maxActiveRocks: 11,
      doubleDropMultiplier: 1.8,
      maxDrops: 3,
      forwardCooldown: 440,
      playerSpeedMultiplier: 1,
      jumpPowerMultiplier: 1,
      gravityMultiplier: 1,
      levelTimeMultiplier: 1,
      challengePlatformChance: 0.44,
      smallPlatformChance: 0.55,
      platformWidthScale: 1,
      verticalVariationChance: 0.86,
      verticalRiseMin: 20,
      verticalRiseMax: 80,
      verticalDropMin: 26,
      verticalDropMax: 104,
      largeDropChance: 0.3,
      largeDropMin: 102,
      largeDropMax: 138,
      downwardGapReward: 0.4
    },
    impossible: {
      label: "Impossible",
      platformGapScale: 1.34,
      platformGapBonus: 52,
      rockIntervalMultiplier: 0.34,
      showerIntervalMultiplier: 0.42,
      rockSpeedMultiplier: 1.68,
      activeRockBonus: 8,
      maxActiveRocks: 14,
      doubleDropMultiplier: 2.4,
      maxDrops: 4,
      forwardCooldown: 280,
      playerSpeedMultiplier: 1.28,
      jumpPowerMultiplier: 1.16,
      gravityMultiplier: 0.96,
      levelTimeMultiplier: 0.82,
      challengePlatformChance: 0.68,
      smallPlatformChance: 0.78,
      platformWidthScale: 0.8,
      verticalVariationChance: 0.94,
      verticalRiseMin: 22,
      verticalRiseMax: 90,
      verticalDropMin: 30,
      verticalDropMax: 122,
      largeDropChance: 0.42,
      largeDropMin: 116,
      largeDropMax: 156,
      downwardGapReward: 0.46
    }
  };
  const difficultyModeNames = Object.keys(difficultyModes);
  const storedDifficultyMode = localStorage.getItem(difficultyStorageKey);
  let difficultyMode = difficultyModeNames.includes(storedDifficultyMode) ? storedDifficultyMode : "medium";
  const difficultyButtons = shell ? Array.from(shell.querySelectorAll("[data-difficulty]")) : [];
  const musicVolumeSlider = document.getElementById("coltRunMusicVolume");
  const musicToggleButton = document.getElementById("coltRunMusicToggle");
  const musicVolumeStorageKey = "coltRunMusicVolumeV1";
  const ensureMediaSource = (media, preload = "auto") => {
    if (!media || media.getAttribute("src")) return media;
    const src = media.dataset.src;
    if (!src) return media;
    media.preload = preload;
    media.src = src;
    media.load();
    return media;
  };
  const releaseMediaSource = media => {
    if (!media) return;
    media.pause();
    media.removeAttribute("src");
    media.load();
  };
  const createDeferredAudio = (src, loop = false) => {
    const audio = new Audio();
    audio.dataset.src = src;
    audio.preload = "none";
    audio.loop = loop;
    return audio;
  };
  const createDeferredVideo = src => {
    const video = document.createElement("video");
    video.dataset.src = src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    return video;
  };
  const decodedVideoFrameVersions = new WeakMap();
  const decodedVideoFrameCallbackIds = new WeakMap();
  const useTimeBasedDecodedVideoFrames = /firefox/i.test(navigator.userAgent);
  const trackDecodedVideoFrames = video => {
    if (!video || typeof video.requestVideoFrameCallback !== "function" || decodedVideoFrameCallbackIds.has(video)) return;
    const onVideoFrame = () => {
      decodedVideoFrameVersions.set(video, (decodedVideoFrameVersions.get(video) || 0) + 1);
      decodedVideoFrameCallbackIds.set(video, video.requestVideoFrameCallback(onVideoFrame));
    };
    decodedVideoFrameCallbackIds.set(video, video.requestVideoFrameCallback(onVideoFrame));
  };
  const stopTrackingDecodedVideoFrames = video => {
    const callbackId = decodedVideoFrameCallbackIds.get(video);
    if (callbackId === undefined || typeof video.cancelVideoFrameCallback !== "function") return;
    video.cancelVideoFrameCallback(callbackId);
    decodedVideoFrameCallbackIds.delete(video);
  };
  const getDecodedVideoFrameStamp = (video, fallbackFrameRate = 30) => {
    if (!useTimeBasedDecodedVideoFrames && typeof video.requestVideoFrameCallback === "function") {
      trackDecodedVideoFrames(video);
      return decodedVideoFrameVersions.get(video) || 0;
    }
    return Math.floor(video.currentTime * fallbackFrameRate);
  };
  const mrNievesRunMediaSource = "assets/colt-run-mr-nieves-run.mp4?v=20260717-run-audio1";
  const ambientAudio = createDeferredAudio("assets/colt-run-world-ambience.mp3?v=20260714-ambience-seamless", true);
  const inGameMusicTracks = [
    {
      id: "caestus",
      source: "assets/colt-run-game-music-test.ogg?v=20260720-two-track-playlist1",
      gain: 1
    },
    {
      id: "battle-theme-a",
      source: "assets/colt-run-game-music-battle-theme-a.mp3?v=20260720-two-track-playlist1",
      gain: 0.83
    },
    {
      id: "epic-boss-battle",
      source: "assets/colt-run-game-music-epic-boss-battle.wav?v=20260720-three-track-playlist1",
      gain: 0.5
    },
    {
      id: "dark-descent",
      source: "assets/colt-run-game-music-dark-descent.mp3?v=20260721-four-track-playlist1",
      gain: 1.05
    },
    {
      id: "wasteland-showdown",
      source: "assets/colt-run-game-music-wasteland-showdown.mp3?v=20260721-six-track-playlist1",
      gain: 1.08
    },
    {
      id: "battle-theme-1",
      source: "assets/colt-run-game-music-battle-theme-1.mp3?v=20260721-six-track-playlist1",
      gain: 1.36
    },
    {
      id: "battle-theme-3",
      source: "assets/colt-run-game-music-battle-theme-3.mp3?v=20260721-eight-track-playlist1",
      gain: 1.12
    },
    {
      id: "battle-theme-4",
      source: "assets/colt-run-game-music-battle-theme-4.mp3?v=20260721-eight-track-playlist1",
      gain: 1.28
    },
    {
      id: "battle-mus",
      source: "assets/colt-run-game-music-battle-mus.mp3?v=20260725-ten-track-playlist1",
      gain: 1
    },
    {
      id: "sonic-battle",
      source: "assets/colt-run-game-music-sonic-battle.mp3?v=20260725-ten-track-playlist1",
      gain: 1.28
    }
  ];
  const inGameMusic = createDeferredAudio("");
  const lastInGameMusicTrackStorageKey = "coltRunLastInGameMusicTrackV1";
  let currentInGameMusicTrack = null;
  const characterSelectMusicTracks = [
    createDeferredAudio("assets/colt-run-character-select-music.mp3?v=20260719-character-select1", true),
    createDeferredAudio("assets/colt-run-character-select-music-02.mp3?v=20260730-character-select-track2", true)
  ];
  const lastCharacterSelectMusicStorageKey = "coltRunLastCharacterSelectMusicV1";
  const previousCharacterSelectMusicIndex = Number(localStorage.getItem(lastCharacterSelectMusicStorageKey));
  const characterSelectMusicChoices = characterSelectMusicTracks
    .map((audio, index) => ({ audio, index }))
    .filter(choice => choice.index !== previousCharacterSelectMusicIndex);
  const characterSelectMusicChoice = characterSelectMusicChoices[
    Math.floor(Math.random() * characterSelectMusicChoices.length)
  ] || { audio: characterSelectMusicTracks[0], index: 0 };
  const characterSelectMusic = characterSelectMusicChoice.audio;
  localStorage.setItem(lastCharacterSelectMusicStorageKey, String(characterSelectMusicChoice.index));
  const runningAudio = createDeferredAudio("assets/colt-run-running-audio.mp3?v=20260728-gallop1", true);
  const mrNievesRunningAudio = createDeferredAudio("assets/colt-run-mr-nieves-running-audio.mp3?v=20260728-running1", true);
  const coinPickupAudio = createDeferredAudio("assets/colt-run-coin-pickup-audio.mp3?v=20260730-gameplay-cues1");
  const getReadyAudio = createDeferredAudio("assets/colt-run-get-ready-audio.mp3?v=20260730-robot-countdown1");
  const nextLevelAudio = createDeferredAudio("assets/colt-run-next-level-audio.mp3?v=20260730-gameplay-cues1");
  const gameplayCueVolumeMultipliers = [1, 1.85, 1];
  const coltDeathAudios = [
    createDeferredAudio("assets/colt-run-colt-death-audio.mp3?v=20260728-minecraft-death2"),
    createDeferredAudio("assets/colt-run-game-over-audio.mp3?v=20260730-gameplay-cues1")
  ];
  const coltCelebrationAudios = [
    createDeferredAudio("assets/colt-run-colt-celebration-audio.mp3?v=20260728-gentle-whinny1"),
    createDeferredAudio("assets/colt-run-colt-celebration-audio-02.mp3?v=20260729-horse2celeb1")
  ];
  const mrNievesDeathAudios = [
    createDeferredAudio("assets/colt-run-mr-nieves-death-audio.wav?v=20260727-pain1"),
    createDeferredAudio("assets/colt-run-mr-nieves-death-audio-02.mp3?v=20260728-makedeath2"),
    createDeferredAudio("assets/colt-run-game-over-audio.mp3?v=20260730-gameplay-cues1")
  ];
  const mrNievesCelebrationAudios = [
    createDeferredAudio("assets/colt-run-mr-nieves-celebration-audio.mp3?v=20260728-woohoo1"),
    createDeferredAudio("assets/colt-run-mr-nieves-celebration-audio-02.mp3?v=20260728-letsgo1"),
    createDeferredAudio("assets/colt-run-mr-nieves-celebration-audio-03.mp3?v=20260728-yayboy-ohyeah-boost1"),
    createDeferredAudio("assets/colt-run-mr-nieves-celebration-audio-04.mp3?v=20260728-victory1"),
    createDeferredAudio("assets/colt-run-mr-nieves-celebration-audio-05.mp3?v=20260728-yayboy-ohyeah-boost1")
  ];
  const mrsLevandoskeDeathAudios = [
    createDeferredAudio("assets/colt-run-mrs-levandoske-death-audio.mp3?v=20260905-mrs-audio2"),
    createDeferredAudio("assets/colt-run-mrs-levandoske-death-audio-02.mp3?v=20260908-mrs-death2-trim1")
  ];
  const mrsLevandoskeCelebrationAudios = [
    createDeferredAudio("assets/colt-run-mrs-levandoske-celebration-audio.mp3?v=20260905-mrs-audio2"),
    createDeferredAudio("assets/colt-run-mrs-levandoske-celebration-audio-02.mp3?v=20260905-mrs-audio2"),
    createDeferredAudio("assets/colt-run-mrs-levandoske-celebration-audio-03.mp3?v=20260908-mrs-celebration1")
  ];
  const mrsLevandoskeCueAudios = [...mrsLevandoskeDeathAudios, ...mrsLevandoskeCelebrationAudios];
  const mrsTrittelDeathAudios = [
    createDeferredAudio("assets/colt-run-mrs-trittel-death-audio.mp3?v=20260911-trim1"),
    createDeferredAudio("assets/colt-run-mrs-trittel-death-audio-02.mp3?v=20260911-death2-lower1")
  ];
  const mrsTrittelCelebrationAudios = [
    createDeferredAudio("assets/colt-run-mrs-trittel-celebration-audio.mp3?v=20260911-celebration1"),
    createDeferredAudio("assets/colt-run-mrs-trittel-celebration-audio-02.mp3?v=20260911-celebration2"),
    createDeferredAudio("assets/colt-run-mrs-trittel-celebration-audio-03.mp3?v=20260911-celebration3")
  ];
  const mrsKochDeathAudios = [
    createDeferredAudio("assets/colt-run-mrs-koch-death-audio.mp3?v=20260912-trim1"),
    createDeferredAudio("assets/colt-run-mrs-koch-death-audio-02.mp3?v=20260912-trim1"),
    createDeferredAudio("assets/colt-run-mrs-koch-death-audio-03.mp3?v=20260912-new3")
  ];
  const mrsKochCelebrationAudios = [
    createDeferredAudio("assets/colt-run-mrs-koch-celebration-audio.mp3?v=20260912-trim1"),
    createDeferredAudio("assets/colt-run-mrs-koch-celebration-audio-02.mp3?v=20260912-trim1"),
    createDeferredAudio("assets/colt-run-mrs-koch-celebration-audio-03.mp3?v=20260912-trim1"),
    createDeferredAudio("assets/colt-run-mrs-koch-celebration-audio-04.mp3?v=20260912-new4")
  ];
  const mrsLevandoskeCueVolumeMultipliers = [2.4, 2.4, 1, 1, 1];
  const mrNievesCelebrationVolumeMultipliers = [1, 1, 1.4, 1, 1.4];
  let lastColtDeathAudioIndex = -1;
  let lastColtCelebrationAudioIndex = -1;
  let lastMrNievesDeathAudioIndex = -1;
  let lastMrNievesCelebrationAudioIndex = -1;
  let lastMrsLevandoskeDeathAudioIndex = -1;
  let lastMrsLevandoskeCelebrationAudioIndex = -1;
  let lastMrsTrittelDeathAudioIndex = -1;
  let lastMrsTrittelCelebrationAudioIndex = -1;
  let lastMrsKochDeathAudioIndex = -1;
  let lastMrsKochCelebrationAudioIndex = -1;
  const ambientLayerVolume = 1;
  const inGameMusicLayerVolume = 0.5;
  const characterSelectMusicLayerVolume = 0.7;
  const runningLayerVolume = 0.9;
  const gameplayCueLayerVolume = 1;
  const coltDeathLayerVolume = 1;
  const coltCelebrationLayerVolume = 1;
  const coltCelebrationAudioCueSeconds = 0.74;
  const mrNievesDeathLayerVolume = 1;
  const mrNievesCelebrationLayerVolume = 1;
  const ambientBoostGain = 3.6;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let ambientAudioContext = null;
  let ambientGainNode = null;
  let ambientSourceNode = null;
  const storedMusicVolumeValue = localStorage.getItem(musicVolumeStorageKey);
  const storedMusicVolume = storedMusicVolumeValue === null ? Number.NaN : Number(storedMusicVolumeValue);
  let musicVolume = Number.isFinite(storedMusicVolume) ? Math.max(0, Math.min(1, storedMusicVolume)) : 0.42;
  let lastAudibleMusicVolume = musicVolume > 0 ? musicVolume : 0.42;
  let musicMuted = musicVolume <= 0;
  ambientAudio.volume = musicMuted ? 0 : musicVolume * ambientLayerVolume;
  ambientAudio.muted = musicMuted;
  inGameMusic.volume = musicMuted ? 0 : musicVolume * inGameMusicLayerVolume;
  inGameMusic.muted = musicMuted;
  characterSelectMusicTracks.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume * characterSelectMusicLayerVolume;
    audio.muted = musicMuted;
  });
  runningAudio.volume = musicMuted ? 0 : musicVolume * runningLayerVolume;
  runningAudio.muted = musicMuted;
  mrNievesRunningAudio.volume = musicMuted ? 0 : musicVolume * runningLayerVolume;
  mrNievesRunningAudio.muted = musicMuted;
  [coinPickupAudio, getReadyAudio, nextLevelAudio].forEach((audio, index) => {
    audio.volume = musicMuted
      ? 0
      : Math.min(1, musicVolume * gameplayCueLayerVolume * gameplayCueVolumeMultipliers[index]);
    audio.muted = musicMuted;
  });
  coltDeathAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume * coltDeathLayerVolume;
    audio.muted = musicMuted;
  });
  coltCelebrationAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume * coltCelebrationLayerVolume;
    audio.muted = musicMuted;
  });
  mrNievesDeathAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume * mrNievesDeathLayerVolume;
    audio.muted = musicMuted;
  });
  mrNievesCelebrationAudios.forEach((audio, index) => {
    audio.volume = musicMuted
      ? 0
      : Math.min(1, musicVolume * mrNievesCelebrationLayerVolume * mrNievesCelebrationVolumeMultipliers[index]);
    audio.muted = musicMuted;
  });
  mrsLevandoskeCueAudios.forEach((audio, index) => {
    audio.volume = musicMuted ? 0 : Math.min(1, musicVolume * mrsLevandoskeCueVolumeMultipliers[index]);
    audio.muted = musicMuted;
  });
  mrsTrittelDeathAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume;
    audio.muted = musicMuted;
  });
  mrsTrittelCelebrationAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume;
    audio.muted = musicMuted;
  });
  mrsKochDeathAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume;
    audio.muted = musicMuted;
  });
  mrsKochCelebrationAudios.forEach(audio => {
    audio.volume = musicMuted ? 0 : musicVolume;
    audio.muted = musicMuted;
  });
  const keys = { left: false, right: false, jump: false };
  // Require a fresh press for each jump. This prevents a held key or a missed
  // key-up event from immediately launching the runner again after landing.
  let jumpConsumed = false;
  let animationId = 0;
  let lastRenderedTimeText = "";
  let lastOverlayFrameAt = 0;
  let lastSimulationFrameAt = 0;
  let level = 1;
  let levelSeed = Date.now();
  let levelStart = performance.now();
  let runTimeBankSeconds = 0;
  let levelDurationSeconds = 60;
  let cameraX = 0;
  let score = 0;
  let won = false;
  let lost = false;
  let finishLandingPending = false;
  let finishPlatform = null;
  let finishTouchElapsedSeconds = 0;
  let coltCelebrationAudioPending = false;
  let coltCelebrationLastVideoTime = 0;
  let deathLeaderboardHandled = false;
  let pendingLeaderboardEntry = null;
  let leaderboard = [];
  let leaderboardOpenedAt = 0;
  let activeLeaderboardMode = difficultyMode;
  let platforms = [];
  let coins = [];
  let fallingLavaRocks = [];
  let nextLavaRockAt = 0;
  let nextForwardLavaRockAt = 0;
  let nextLavaRockShowerAt = 0;
  let flag = { x: 0, y: 0 };
  let deathStartedAt = 0;
  let deathX = 0;
  let deathY = 0;
  let deathFallStartY = 0;
  let currentBackgroundIndex = 0;
  let lastBackgroundIndex = -1;
  let backgroundDeck = [];
  let currentStartingPlatformSprite = 0;
  let lastStartingPlatformSprite = -1;
  let startingPlatformDeck = [];
  const getDifficultySettings = () => difficultyModes[difficultyMode] || difficultyModes.medium;
  const setTimeDisplay = value => {
    const text = String(value);
    if (text === lastRenderedTimeText) return;
    lastRenderedTimeText = text;
    timeNode.textContent = text;
  };
  const updateDifficultyButtons = () => {
    difficultyButtons.forEach(button => {
      const selected = button.dataset.difficulty === difficultyMode;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  };
  const setDifficultyMode = mode => {
    if (!difficultyModes[mode]) return;
    if (difficultyMode === mode) {
      syncGameStatus();
      canvas.focus({ preventScroll: true });
      return;
    }
    difficultyMode = mode;
    localStorage.setItem(difficultyStorageKey, difficultyMode);
    updateDifficultyButtons();
    level = 1;
    resetLevel(true);
    syncGameStatus();
  };
  const updateCharacterButtons = () => {
    characterButtons.forEach(button => {
      const selected = button.dataset.character === selectedCharacter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  };
  const openCharacterSelect = () => {
    characterSelectOpen = true;
    deathStatusText = "";
    if (characterSelectPanel) characterSelectPanel.hidden = false;
    updateCharacterButtons();
    stopRunningAudio();
    [
      getColtIdleVideo(),
      getMrNievesIdleVideo(),
      getMrsLevandoskeIdleVideo(),
      getMrsTrittelIdleVideo(),
      getMrsKochIdleVideo()
    ].forEach(video => {
      ensureMediaSource(video);
      const hasFinished = video.ended
        || (Number.isFinite(video.duration) && video.duration > 0 && video.currentTime >= video.duration - 0.08);
      if (!hasFinished) return;
      try {
        video.currentTime = 0;
      } catch {}
    });
    characterPlaybackKey = "";
    syncCharacterVideoPlayback(true);
    if (initialCharacterSelectionPending) playColtRunAudio();
    syncGameStatus();
  };
  const closeCharacterSelect = () => {
    characterSelectOpen = false;
    if (characterSelectPanel) characterSelectPanel.hidden = true;
    canvas.focus({ preventScroll: true });
  };
  const setCharacter = character => {
    if (!characterNames[character]) return;
    if (initialCharacterSelectionPending) {
      initialCharacterSelectionPending = false;
      characterSelectMusicTracks.forEach(audio => {
        audio.pause();
        try {
          audio.currentTime = 0;
        } catch {}
      });
    }
    selectedCharacter = character;
    localStorage.setItem(characterStorageKey, selectedCharacter);
    updateCharacterButtons();
    if (selectedCharacter === "mrNieves") chooseMrNievesIdleVideo();
    if (selectedCharacter === "mrsLevandoske") chooseMrsLevandoskeIdleVideo();
    if (selectedCharacter === "mrsTrittel") chooseMrsTrittelIdleVideo();
    if (selectedCharacter === "mrsKoch") chooseMrsKochIdleVideo();
    ensureCharacterMedia(selectedCharacter);
    resetLevel(true);
    closeCharacterSelect();
    playColtRunAudio();
    playGameplayCue(getReadyAudio);
    syncGameStatus();
  };
  const player = { x: 48, y: 300, w: 82, h: 62, vx: 0, vy: 0, grounded: false, groundPlatform: null, facing: 1, state: "idle", jumpPrepUntil: 0 };
  const coltSprites = {
    idle: new Image(),
    run: new Image(),
    run2: new Image(),
    run3: new Image(),
    jumpPrep: new Image(),
    leap: new Image(),
    deathLoading: new Image()
  };
  Object.values(coltSprites).forEach(image => {
    image.decoding = "async";
  });
  coltSprites.idle.src = "assets/colt-run-idle.png?v=20260702-legfix";
  coltSprites.run.src = "assets/colt-run-run.png?v=20260703-holefix";
  coltSprites.run2.src = "assets/colt-run-run-2.png?v=20260702-run2";
  coltSprites.run3.src = "assets/colt-run-run-3.png?v=20260702-run3";
  coltSprites.jumpPrep.src = "assets/colt-run-jump-prep.png?v=20260702-clean";
  coltSprites.leap.src = "assets/colt-run-leap.png?v=20260702-clean";
  coltSprites.deathLoading.src = "assets/colt-run-death-loading.png?v=20260730-death-loading1";
  const smallPlatformSpriteIndex = 21;
  const horseHeadPlatformSpriteIndex = 8;
  const dragonHeadPlatformSpriteIndex = 31;
  const churchPlatformSpriteIndex = 32;
  const bishopPlatformSpriteIndex = 33;
  const scenicPlatformSpriteIndexSet = new Set([churchPlatformSpriteIndex, bishopPlatformSpriteIndex]);
  const challengePillarSpriteIndex = 26;
  const challengePlatformSpriteIndexes = [challengePillarSpriteIndex, 27, 28, 29, 30];
  const challengePlatformSpriteIndexSet = new Set(challengePlatformSpriteIndexes);
  const tallChallengePlatformSpriteIndexSet = new Set([challengePillarSpriteIndex, 27]);
  const platformAssetVersions = Array.from({ length: 34 }, () => "20260718-platform07-replace1");
  platformAssetVersions[0] = "20260718-platform01-replace1";
  platformAssetVersions[1] = "20260718-platform02-replace1";
  platformAssetVersions[3] = "20260718-platform04-replace1";
  platformAssetVersions[4] = "20260718-platform05-replace1";
  platformAssetVersions[7] = "20260721-platform08-incline1";
  platformAssetVersions[horseHeadPlatformSpriteIndex] = "20260721-platform09-horse-head1";
  platformAssetVersions[9] = "20260719-platform10-replace1";
  platformAssetVersions[10] = "20260719-platform11-replace1";
  platformAssetVersions[11] = "20260719-platform12-replace1";
  platformAssetVersions[12] = "20260718-platform13-replace1";
  platformAssetVersions[13] = "20260720-platform14-colored-crest1";
  platformAssetVersions[14] = "20260718-platform15-replace1";
  platformAssetVersions[15] = "20260719-platform16-replace1";
  platformAssetVersions[16] = "20260720-platform17-glowing-crest1";
  platformAssetVersions[17] = "20260720-platform18-colored-crest1";
  platformAssetVersions[18] = "20260720-platform19-colored-fallback1";
  platformAssetVersions[19] = "20260720-platform20-colored-fallback1";
  platformAssetVersions[20] = "20260718-platform21-replace1";
  platformAssetVersions[22] = "20260721-platform23-new1";
  platformAssetVersions[23] = "20260721-platform24-new1";
  platformAssetVersions[24] = "20260721-platform25-new1";
  platformAssetVersions[25] = "20260721-platform26-new1";
  platformAssetVersions[26] = "20260721-platform27-challenge1";
  platformAssetVersions[27] = "20260721-platform28-challenge1";
  platformAssetVersions[28] = "20260721-platform29-challenge1";
  platformAssetVersions[29] = "20260721-platform30-challenge1";
  platformAssetVersions[30] = "20260721-platform31-challenge1";
  platformAssetVersions[dragonHeadPlatformSpriteIndex] = "20260725-platform32-dragon-head3";
  platformAssetVersions[churchPlatformSpriteIndex] = "20260722-platform33-st-cletus-church1";
  platformAssetVersions[bishopPlatformSpriteIndex] = "20260722-platform34-bishop-statue1";
  const platformSpriteSources = platformAssetVersions.map((version, index) => (
    `assets/colt-run-platform-${String(index + 1).padStart(2, "0")}.png?v=${version}`
  ));
  const platformSprites = platformSpriteSources.map(() => {
    const image = new Image();
    image.decoding = "async";
    return image;
  });
  const retiredPlatformSpriteIndexes = new Set([18, 19]);
  const ensurePlatformSprite = index => {
    const spriteIndex = Math.abs(index) % platformSprites.length;
    const sprite = platformSprites[spriteIndex];
    if (!sprite.getAttribute("src")) sprite.src = platformSpriteSources[spriteIndex];
    return sprite;
  };
  const platformSurfaceRatios = [0.24, 0.27, 0.20, 0.18, 0.24, 0.27, 0.22, 0.25, 0.49, 0.24, 0.23, 0.22, 0.42, 0.52, 0.41, 0.13, 0.52, 0.50, 0.50, 0.50, 0.22, 0.18, 0.41, 0.25, 0.31, 0.30, 0.16, 0.23, 0.30, 0.41, 0.25, 0.54, 0.61, 0.61];
  const platformCollisionProfiles = {
    0: { offsetY: 10 },
    7: { leftSurfaceRatio: 0.47, rightSurfaceRatio: 0.03 },
    22: { surfacePoints: [[0, 0.285], [0.2, 0.32], [0.5, 0.41], [0.8, 0.48], [1, 0.50]] },
    23: { surfacePoints: [[0, 0.28], [0.62, 0.28], [0.72, 0.245], [0.85, 0.17], [1, 0.17]] },
    24: { surfacePoints: [[0, 0.16], [0.35, 0.17], [0.45, 0.23], [0.58, 0.40], [0.70, 0.48], [1, 0.48]] },
    25: { surfacePoints: [[0, 0.31], [0.35, 0.31], [0.43, 0.29], [0.68, 0.11], [0.75, 0.10], [1, 0.10]] }
  };
  const platformFlagAnchors = {
    0: { xRatio: 0.64 }
  };

  const getPlatformDrawSize = platform => {
    const spriteIndex = platform.sprite % platformSprites.length;
    const sprite = platformSprites[spriteIndex];
    const spriteReady = sprite.complete && sprite.naturalWidth;
    if (
      spriteReady &&
      platform.drawSizeCache &&
      platform.drawSizeCache.spriteIndex === spriteIndex &&
      platform.drawSizeCache.width === platform.w &&
      platform.drawSizeCache.naturalWidth === sprite.naturalWidth &&
      platform.drawSizeCache.naturalHeight === sprite.naturalHeight
    ) {
      return platform.drawSizeCache;
    }
    const drawW = spriteIndex === smallPlatformSpriteIndex
      ? Math.max(platform.w + 28, platform.w * 1.14)
      : challengePlatformSpriteIndexSet.has(spriteIndex)
        ? Math.max(platform.w + 36, platform.w * 1.18)
        : Math.max(platform.w + 72, platform.w * 1.22);
    const naturalRatio = spriteReady ? sprite.naturalHeight / sprite.naturalWidth : 0.48;
    const drawH = spriteIndex === smallPlatformSpriteIndex
      ? Math.max(54, Math.min(112, drawW * naturalRatio))
      : spriteIndex === dragonHeadPlatformSpriteIndex
        ? Math.max(150, Math.min(260, drawW * naturalRatio))
      : scenicPlatformSpriteIndexSet.has(spriteIndex)
        ? Math.max(150, Math.min(250, drawW * naturalRatio))
      : spriteIndex === horseHeadPlatformSpriteIndex
        ? Math.max(118, Math.min(230, drawW * naturalRatio))
      : tallChallengePlatformSpriteIndexSet.has(spriteIndex)
        ? Math.max(132, Math.min(210, drawW * naturalRatio))
        : challengePlatformSpriteIndexSet.has(spriteIndex)
          ? Math.max(92, Math.min(175, drawW * naturalRatio))
        : Math.max(82, Math.min(190, drawW * naturalRatio));
    const drawSize = { drawW, drawH };
    if (spriteReady) {
      platform.drawSizeCache = {
        ...drawSize,
        spriteIndex,
        width: platform.w,
        naturalWidth: sprite.naturalWidth,
        naturalHeight: sprite.naturalHeight
      };
    }
    return drawSize;
  };

  const getPlatformSurfaceY = (platform, footX) => {
    const spriteIndex = platform.sprite % platformSprites.length;
    const profile = platformCollisionProfiles[spriteIndex];
    if (!profile) return platform.y;
    if (Number.isFinite(profile.offsetY)) return platform.y + profile.offsetY;
    const { drawH } = getPlatformDrawSize(platform);
    const localX = Math.max(0, Math.min(1, (footX - platform.x) / platform.w));
    let surfaceRatio;
    if (Array.isArray(profile.surfacePoints) && profile.surfacePoints.length > 1) {
      let rightPointIndex = profile.surfacePoints.findIndex(point => point[0] >= localX);
      if (rightPointIndex < 0) rightPointIndex = profile.surfacePoints.length - 1;
      else if (rightPointIndex === 0) rightPointIndex = 1;
      const leftPoint = profile.surfacePoints[rightPointIndex - 1];
      const rightPoint = profile.surfacePoints[Math.min(rightPointIndex, profile.surfacePoints.length - 1)];
      const segmentProgress = Math.max(0, Math.min(1, (localX - leftPoint[0]) / Math.max(0.001, rightPoint[0] - leftPoint[0])));
      surfaceRatio = leftPoint[1] + (rightPoint[1] - leftPoint[1]) * segmentProgress;
    } else {
      surfaceRatio = profile.leftSurfaceRatio + (profile.rightSurfaceRatio - profile.leftSurfaceRatio) * localX;
    }
    return platform.y + drawH * (surfaceRatio - platformSurfaceRatios[spriteIndex]);
  };
  const lavaRockSpriteSources = Array.from({ length: 32 }, (_, index) => (
    `assets/colt-run-lava-rock-${String(index + 1).padStart(2, "0")}.png?v=20260707-rocks6`
  ));
  lavaRockSpriteSources[10] = "assets/colt-run-lava-rock-11.png?v=20260721-new-rocks1";
  lavaRockSpriteSources[11] = "assets/colt-run-lava-rock-12.png?v=20260721-new-rocks1";
  lavaRockSpriteSources[12] = "assets/colt-run-lava-rock-13.png?v=20260721-new-rocks1";
  for (let index = 13; index < 18; index += 1) {
    lavaRockSpriteSources[index] = `assets/colt-run-lava-rock-${String(index + 1).padStart(2, "0")}.png?v=20260726-lava-heads1`;
  }
  for (let index = 18; index < 26; index += 1) {
    lavaRockSpriteSources[index] = `assets/colt-run-lava-rock-${String(index + 1).padStart(2, "0")}.png?v=20260726-background8-rocks1`;
  }
  for (let index = 26; index < 32; index += 1) {
    lavaRockSpriteSources[index] = `assets/colt-run-lava-rock-${String(index + 1).padStart(2, "0")}.png?v=20260730-background9-rocks1`;
  }
  const activeLavaRockSpriteIndexes = lavaRockSpriteSources.map((_, index) => index);
  const background008Index = 7;
  const background009Index = 8;
  const background008FeaturedLavaRockChance = 0.75;
  const background008FeaturedLavaRockSpriteIndexes = Array.from({ length: 8 }, (_, index) => index + 18);
  const background008LegacyLavaRockSpriteIndexes = activeLavaRockSpriteIndexes.filter(index => (
    !background008FeaturedLavaRockSpriteIndexes.includes(index)
  ));
  const background009FeaturedLavaRockChance = 0.75;
  const background009FeaturedLavaRockSpriteIndexes = Array.from({ length: 6 }, (_, index) => index + 26);
  const background009LegacyLavaRockSpriteIndexes = activeLavaRockSpriteIndexes.filter(index => (
    !background009FeaturedLavaRockSpriteIndexes.includes(index)
  ));
  const chooseRegularLavaRockSpriteIndex = () => {
    let spriteIndexes = activeLavaRockSpriteIndexes;
    if (currentBackgroundIndex === background008Index) {
      spriteIndexes = Math.random() < background008FeaturedLavaRockChance
        ? background008FeaturedLavaRockSpriteIndexes
        : background008LegacyLavaRockSpriteIndexes;
    } else if (currentBackgroundIndex === background009Index) {
      spriteIndexes = Math.random() < background009FeaturedLavaRockChance
        ? background009FeaturedLavaRockSpriteIndexes
        : background009LegacyLavaRockSpriteIndexes;
    }
    return spriteIndexes[Math.floor(Math.random() * spriteIndexes.length)];
  };
  const lavaRockSprites = lavaRockSpriteSources.map(() => {
    const image = new Image();
    image.decoding = "async";
    return image;
  });
  const ensureLavaRockSprite = index => {
    const spriteIndex = Math.abs(index) % lavaRockSprites.length;
    const sprite = lavaRockSprites[spriteIndex];
    if (!sprite.getAttribute("src")) sprite.src = lavaRockSpriteSources[spriteIndex];
    return sprite;
  };
  const lavaRockShowerSpriteSources = [
    "assets/colt-run-lava-rock-shower-01.png?v=20260707-shower1",
    "assets/colt-run-lava-rock-shower-02.png?v=20260711-shower2",
    "assets/colt-run-lava-rock-shower-03.png?v=20260721-meteor-shower1"
  ];
  const lavaRockShowerSprites = lavaRockShowerSpriteSources.map(() => {
    const image = new Image();
    image.decoding = "async";
    return image;
  });
  const ensureLavaRockShowerSprite = index => {
    const spriteIndex = Math.abs(index) % lavaRockShowerSprites.length;
    const sprite = lavaRockShowerSprites[spriteIndex];
    if (!sprite.getAttribute("src")) sprite.src = lavaRockShowerSpriteSources[spriteIndex];
    return sprite;
  };
  const lavaRockVideoSpecialSources = [
    "assets/colt-run-lava-rock-video-special-01.mp4?v=20260707-video-special1",
    "assets/colt-run-lava-rock-video-special-02.mp4?v=20260715-video-special2"
  ];
  const lavaRockVideoSpecials = lavaRockVideoSpecialSources.map(createDeferredVideo);
  const lavaRockVideoFrameSize = 260;
  const lavaRockVideoFrameCanvas = document.createElement("canvas");
  lavaRockVideoFrameCanvas.width = lavaRockVideoFrameSize;
  lavaRockVideoFrameCanvas.height = lavaRockVideoFrameSize;
  const lavaRockVideoFrameContext = lavaRockVideoFrameCanvas.getContext("2d", { willReadFrequently: true });
  const lavaRockVideoCropCanvas = document.createElement("canvas");
  const lavaRockVideoCropContext = lavaRockVideoCropCanvas.getContext("2d");
  let lavaRockVideoFrameStamp = -1;
  let lavaRockVideoFrameSource = -1;
  const lavaRockHitProfiles = [
    { coreX: 0.35, coreY: 0.71, rx: 0.18, ry: 0.18 },
    { coreX: 0.37, coreY: 0.59, rx: 0.22, ry: 0.24 },
    { coreX: 0.26, coreY: 0.59, rx: 0.19, ry: 0.27 },
    { coreX: 0.38, coreY: 0.65, rx: 0.22, ry: 0.21 },
    { coreX: 0.35, coreY: 0.57, rx: 0.23, ry: 0.24 },
    { coreX: 0.34, coreY: 0.62, rx: 0.22, ry: 0.23 },
    { coreX: 0.34, coreY: 0.62, rx: 0.24, ry: 0.22 },
    { coreX: 0.34, coreY: 0.63, rx: 0.24, ry: 0.22 },
    { coreX: 0.38, coreY: 0.67, rx: 0.18, ry: 0.19 },
    { coreX: 0.32, coreY: 0.68, rx: 0.21, ry: 0.2 },
    { coreX: 0.34, coreY: 0.67, rx: 0.25, ry: 0.25 },
    { coreX: 0.16, coreY: 0.78, rx: 0.14, ry: 0.19 },
    { coreX: 0.30, coreY: 0.66, rx: 0.25, ry: 0.27 },
    { coreX: 0.30, coreY: 0.56, rx: 0.27, ry: 0.34 },
    { coreX: 0.29, coreY: 0.58, rx: 0.27, ry: 0.32 },
    { coreX: 0.30, coreY: 0.57, rx: 0.27, ry: 0.34 },
    { coreX: 0.29, coreY: 0.57, rx: 0.27, ry: 0.31 },
    { coreX: 0.30, coreY: 0.58, rx: 0.27, ry: 0.31 },
    { coreX: 0.31, coreY: 0.72, rx: 0.25, ry: 0.23 },
    { coreX: 0.29, coreY: 0.76, rx: 0.24, ry: 0.18 },
    { coreX: 0.35, coreY: 0.75, rx: 0.27, ry: 0.2 },
    { coreX: 0.45, coreY: 0.65, rx: 0.27, ry: 0.25 },
    { coreX: 0.27, coreY: 0.80, rx: 0.22, ry: 0.15 },
    { coreX: 0.26, coreY: 0.82, rx: 0.23, ry: 0.13 },
    { coreX: 0.34, coreY: 0.69, rx: 0.28, ry: 0.24 },
    { coreX: 0.50, coreY: 0.60, rx: 0.25, ry: 0.22 },
    { coreX: 0.78, coreY: 0.84, rx: 0.16, ry: 0.14 },
    { coreX: 0.69, coreY: 0.80, rx: 0.20, ry: 0.15 },
    { coreX: 0.73, coreY: 0.84, rx: 0.20, ry: 0.14 },
    { coreX: 0.72, coreY: 0.81, rx: 0.18, ry: 0.14 },
    { coreX: 0.75, coreY: 0.85, rx: 0.16, ry: 0.13 },
    { coreX: 0.73, coreY: 0.84, rx: 0.18, ry: 0.14 }
  ];
  const lavaRockShowerHitProfiles = [
    [
      { coreX: 0.16, coreY: 0.45, rx: 0.045, ry: 0.045 },
      { coreX: 0.33, coreY: 0.25, rx: 0.055, ry: 0.055 },
      { coreX: 0.50, coreY: 0.33, rx: 0.065, ry: 0.085 },
      { coreX: 0.84, coreY: 0.23, rx: 0.045, ry: 0.04 },
      { coreX: 0.13, coreY: 0.72, rx: 0.12, ry: 0.12 },
      { coreX: 0.54, coreY: 0.59, rx: 0.09, ry: 0.09 },
      { coreX: 0.75, coreY: 0.58, rx: 0.065, ry: 0.065 },
      { coreX: 0.49, coreY: 0.82, rx: 0.07, ry: 0.07 },
      { coreX: 0.78, coreY: 0.83, rx: 0.055, ry: 0.055 }
    ],
    [
      { coreX: 0.336, coreY: 0.294, rx: 0.07, ry: 0.09 },
      { coreX: 0.595, coreY: 0.74, rx: 0.065, ry: 0.09 },
      { coreX: 0.814, coreY: 0.75, rx: 0.06, ry: 0.08 },
      { coreX: 0.681, coreY: 0.398, rx: 0.05, ry: 0.085 },
      { coreX: 0.29, coreY: 0.755, rx: 0.04, ry: 0.065 },
      { coreX: 0.066, coreY: 0.545, rx: 0.035, ry: 0.055 },
      { coreX: 0.134, coreY: 0.246, rx: 0.03, ry: 0.052 },
      { coreX: 0.612, coreY: 0.351, rx: 0.043, ry: 0.05 },
      { coreX: 0.165, coreY: 0.666, rx: 0.03, ry: 0.045 },
      { coreX: 0.487, coreY: 0.541, rx: 0.028, ry: 0.05 },
      { coreX: 0.397, coreY: 0.925, rx: 0.03, ry: 0.045 },
      { coreX: 0.588, coreY: 0.182, rx: 0.026, ry: 0.04 },
      { coreX: 0.834, coreY: 0.514, rx: 0.024, ry: 0.04 }
    ],
    [
      { coreX: 0.081, coreY: 0.214, rx: 0.055, ry: 0.07 },
      { coreX: 0.381, coreY: 0.259, rx: 0.06, ry: 0.07 },
      { coreX: 0.649, coreY: 0.18, rx: 0.035, ry: 0.045 },
      { coreX: 0.76, coreY: 0.35, rx: 0.05, ry: 0.07 },
      { coreX: 0.132, coreY: 0.511, rx: 0.035, ry: 0.05 },
      { coreX: 0.424, coreY: 0.54, rx: 0.075, ry: 0.11 },
      { coreX: 0.875, coreY: 0.496, rx: 0.04, ry: 0.055 },
      { coreX: 0.593, coreY: 0.578, rx: 0.025, ry: 0.035 },
      { coreX: 0.20, coreY: 0.699, rx: 0.04, ry: 0.055 },
      { coreX: 0.021, coreY: 0.946, rx: 0.03, ry: 0.04 },
      { coreX: 0.278, coreY: 0.936, rx: 0.045, ry: 0.06 },
      { coreX: 0.532, coreY: 0.901, rx: 0.07, ry: 0.095 },
      { coreX: 0.655, coreY: 0.975, rx: 0.02, ry: 0.03 },
      { coreX: 0.823, coreY: 0.827, rx: 0.09, ry: 0.12 }
    ]
  ];
  const lavaRockVideoSpecialHitProfiles = [
    { coreX: 0.35, coreY: 0.66, rx: 0.2, ry: 0.2 }
  ];
  const lavaRockSingleHitProfiles = lavaRockHitProfiles.map(profile => [profile]);
  lavaRockSingleHitProfiles[25] = [
    { coreX: 0.67, coreY: 0.27, rx: 0.17, ry: 0.16 },
    { coreX: 0.28, coreY: 0.72, rx: 0.2, ry: 0.18 },
    { coreX: 0.72, coreY: 0.73, rx: 0.18, ry: 0.17 }
  ];
  const lavaRockSizeMultipliers = [
    0.72, 0.92, 0.92, 0.9, 0.9, 0.82, 0.84, 0.84, 0.9, 0.9, 0.88, 1.18, 0.9,
    1, 1, 1, 1, 1,
    1, 1.04, 1, 0.96, 1.06, 1.28, 1, 1.08,
    1, 1, 1, 1, 1, 1
  ];
  const backgroundSpriteSources = [
    ...Array.from({ length: 5 }, (_, index) => (
      `assets/colt-run-bg-${String(index + 1).padStart(2, "0")}.png?v=20260719-background-stills-match-videos1`
    )),
    "assets/colt-run-bg-06.png?v=20260724-background6",
    "assets/colt-run-bg-07.png?v=20260725-backgrounds7-8",
    "assets/colt-run-bg-08.png?v=20260725-backgrounds7-8",
    "assets/colt-run-bg-09.png?v=20260730-background9-cartoon-students-replacement2",
    "assets/colt-run-bg-10.png?v=20260730-background10-hq1"
  ];
  const backgroundSprites = backgroundSpriteSources.map(() => {
    const image = new Image();
    image.decoding = "async";
    return image;
  });
  const ensureBackgroundSprite = index => {
    const spriteIndex = Math.abs(index) % backgroundSprites.length;
    const sprite = backgroundSprites[spriteIndex];
    if (!sprite.getAttribute("src")) sprite.src = backgroundSpriteSources[spriteIndex];
    return sprite;
  };
  const animatedBackgroundVideos = [
    "assets/colt-run-bg-01.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-02.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-03.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-04.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-05.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-06.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-07.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-08.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-09.mp4?v=20260905-optimized1",
    "assets/colt-run-bg-10.mp4?v=20260905-optimized1"
  ].map(createDeferredVideo);
  const coinSprite = new Image();
  coinSprite.decoding = "async";
  coinSprite.src = "assets/colt-run-coin.png?v=20260709-coin-gold";
  const coinVideo = createDeferredVideo("assets/colt-run-coin-spin.mp4?v=20260704-coin2");
  const flagVideo = createDeferredVideo("assets/colt-run-flag.mp4?v=20260704-flagblow");
  const coltIdleVideos = [
    createDeferredVideo("assets/colt-run-idle.mp4?v=20260703-idle"),
    createDeferredVideo("assets/colt-run-idle-02.mp4?v=20260724-idle2")
  ];
  coltIdleVideos.forEach(video => {
    video.loop = false;
  });
  let coltIdleIndex = 0;
  const getColtIdleVideo = () => coltIdleVideos[coltIdleIndex];
  const runVideo = createDeferredVideo("assets/colt-run-run.mp4?v=20260704-best-run");
  const leapVideo = createDeferredVideo("assets/colt-run-leap.mp4?v=20260704-best2-leap");
  const coltCelebrationVideo = createDeferredVideo("assets/colt-run-colt-celebration.mp4?v=20260729-celebration1");
  const mrNievesIdleVideos = [
    createDeferredVideo("assets/colt-run-mr-nieves-idle.mp4?v=20260716-idle-remake2"),
    createDeferredVideo("assets/colt-run-mr-nieves-idle-02.mp4?v=20260723-idle2")
  ];
  mrNievesIdleVideos.forEach(video => {
    video.loop = false;
  });
  let mrNievesIdleIndex = 0;
  let lastMrNievesIdleIndex = -1;
  const getMrNievesIdleVideo = () => mrNievesIdleVideos[mrNievesIdleIndex];
  const mrsLevandoskeIdleVideos = [
    createDeferredVideo("assets/colt-run-mrs-levandoske-idle.webm?v=20260910-tight-hq1"),
    createDeferredVideo("assets/colt-run-mrs-levandoske-idle-02.webm?v=20260910-tight-hq1")
  ];
  mrsLevandoskeIdleVideos.forEach(video => {
    video.loop = false;
  });
  let mrsLevandoskeIdleIndex = 0;
  const getMrsLevandoskeIdleVideo = () => mrsLevandoskeIdleVideos[mrsLevandoskeIdleIndex];
  const mrsTrittelIdleVideos = [
    createDeferredVideo("assets/colt-run-mrs-trittel-idle.webm?v=20260910-tight-hq1"),
    createDeferredVideo("assets/colt-run-mrs-trittel-idle-02.webm?v=20260910-tight-hq1")
  ];
  mrsTrittelIdleVideos.forEach(video => {
    video.loop = false;
  });
  let mrsTrittelIdleIndex = 0;
  const getMrsTrittelIdleVideo = () => mrsTrittelIdleVideos[mrsTrittelIdleIndex];
  const mrsTrittelRunVideo = createDeferredVideo("assets/colt-run-mrs-trittel-run.webm?v=20260910-playable1");
  const mrsTrittelJumpVideos = [
    createDeferredVideo("assets/colt-run-mrs-trittel-jump.webm?v=20260912-fast-leap1"),
    createDeferredVideo("assets/colt-run-mrs-trittel-jump-02.webm?v=20260912-fast-leap1")
  ];
  mrsTrittelJumpVideos.forEach(video => {
    video.loop = true;
  });
  let mrsTrittelJumpIndex = -1;
  const getMrsTrittelJumpVideo = () => mrsTrittelJumpVideos[Math.max(0, mrsTrittelJumpIndex)];
  const mrsTrittelDeathVideo = createDeferredVideo("assets/colt-run-mrs-trittel-death.webm?v=20260911-death1");
  const mrsTrittelCelebrationVideos = [
    createDeferredVideo("assets/colt-run-mrs-trittel-celebration.webm?v=20260911-green-key1"),
    createDeferredVideo("assets/colt-run-mrs-trittel-celebration-02.webm?v=20260911-green-key1")
  ];
  mrsTrittelCelebrationVideos.forEach(video => {
    video.loop = true;
  });
  let mrsTrittelCelebrationIndex = -1;
  const getMrsTrittelCelebrationVideo = () => mrsTrittelCelebrationVideos[Math.max(0, mrsTrittelCelebrationIndex)];
  const mrsKochIdleVideos = [
    createDeferredVideo("assets/colt-run-mrs-koch-idle.webm?v=20260910-tight-hq1"),
    createDeferredVideo("assets/colt-run-mrs-koch-idle-02.webm?v=20260910-tight-hq1")
  ];
  mrsKochIdleVideos.forEach(video => {
    video.loop = false;
  });
  let mrsKochIdleIndex = 0;
  const getMrsKochIdleVideo = () => mrsKochIdleVideos[mrsKochIdleIndex];
  const mrsKochIdleBottomPaddingSamples = [
    [36, 35, 35, 37, 47, 43, 38, 36, 26, 16, 11, 12, 13, 12, 12, 14, 15, 11, 10, 8, 8],
    [36, 35, 34, 35, 34, 17, 13, 13, 12, 12, 12, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11]
  ];
  const mrsTrittelIdleBottomPaddingSamples = [
    [13, 13, 13, 13, 13, 13, 13, 13, 20, 32, 32, 32, 22, 16, 16, 19, 20, 20, 20, 20, 20],
    [13, 13, 13, 13, 13, 17, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 20, 8, 8, 8]
  ];
  const getSampledPlatformOffset = (video, sourceHeight, drawHeight, samples, platformSurfaceOffset = 0) => {
    if (!video || !samples?.length) return platformSurfaceOffset;
    const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 6.042;
    const progress = Math.max(0, Math.min(1, video.currentTime / duration));
    const samplePosition = progress * (samples.length - 1);
    const lowerIndex = Math.floor(samplePosition);
    const upperIndex = Math.min(samples.length - 1, lowerIndex + 1);
    const blend = samplePosition - lowerIndex;
    const sourcePadding = samples[lowerIndex] + (samples[upperIndex] - samples[lowerIndex]) * blend;
    return Math.max(0, platformSurfaceOffset + Math.round(sourcePadding * drawHeight / sourceHeight));
  };
  const mrsKochRunVideo = createDeferredVideo("assets/colt-run-mrs-koch-run.webm?v=20260912-green-key1");
  const mrsKochJumpVideos = [
    createDeferredVideo("assets/colt-run-mrs-koch-jump.webm?v=20260912-green-key1"),
    createDeferredVideo("assets/colt-run-mrs-koch-jump-02.webm?v=20260912-green-key1")
  ];
  mrsKochJumpVideos.forEach(video => {
    video.loop = true;
  });
  let mrsKochJumpIndex = -1;
  const getMrsKochJumpVideo = () => mrsKochJumpVideos[Math.max(0, mrsKochJumpIndex)];
  const mrsKochDeathVideos = [
    createDeferredVideo("assets/colt-run-mrs-koch-death.webm?v=20260912-green-key1"),
    createDeferredVideo("assets/colt-run-mrs-koch-death-02.webm?v=20260912-green-key1")
  ];
  mrsKochDeathVideos.forEach(video => {
    video.loop = false;
  });
  let mrsKochDeathIndex = -1;
  const getMrsKochDeathVideo = () => mrsKochDeathVideos[Math.max(0, mrsKochDeathIndex)];
  const mrsKochCelebrationVideos = [
    createDeferredVideo("assets/colt-run-mrs-koch-celebration.webm?v=20260912-green-key1"),
    createDeferredVideo("assets/colt-run-mrs-koch-celebration-02.webm?v=20260912-green-key1")
  ];
  mrsKochCelebrationVideos.forEach(video => {
    video.loop = true;
  });
  let mrsKochCelebrationIndex = -1;
  const getMrsKochCelebrationVideo = () => mrsKochCelebrationVideos[Math.max(0, mrsKochCelebrationIndex)];
  const mrsLevandoskeRunVideo = createDeferredVideo("assets/colt-run-mrs-levandoske-run.webm?v=20260905-green-key2");
  const mrsLevandoskeJumpVideos = [
    createDeferredVideo("assets/colt-run-mrs-levandoske-jump.webm?v=20260905-green-key2"),
    createDeferredVideo("assets/colt-run-mrs-levandoske-jump-02.webm?v=20260905-green-key2")
  ];
  let mrsLevandoskeJumpIndex = -1;
  const getMrsLevandoskeJumpVideo = () => mrsLevandoskeJumpVideos[Math.max(0, mrsLevandoskeJumpIndex)];
  const mrsLevandoskeDeathVideo = createDeferredVideo("assets/colt-run-mrs-levandoske-death.webm?v=20260905-green-key2");
  const mrsLevandoskeCelebrationVideos = [
    createDeferredVideo("assets/colt-run-mrs-levandoske-celebration.webm?v=20260908-green-key1"),
    createDeferredVideo("assets/colt-run-mrs-levandoske-celebration-02.webm?v=20260908-green-key1")
  ];
  mrsLevandoskeCelebrationVideos.forEach(video => {
    video.loop = true;
  });
  let mrsLevandoskeCelebrationIndex = -1;
  const getMrsLevandoskeCelebrationVideo = () => mrsLevandoskeCelebrationVideos[Math.max(0, mrsLevandoskeCelebrationIndex)];
  const mrNievesRunVideo = createDeferredVideo(mrNievesRunMediaSource);
  const mrNievesInAirVideos = [
    createDeferredVideo("assets/colt-run-mr-nieves-inair.mp4?v=20260717-inair1"),
    createDeferredVideo("assets/colt-run-mr-nieves-inair-02.mp4?v=20260723-inair2")
  ];
  let mrNievesInAirIndex = 0;
  const getMrNievesInAirVideo = () => mrNievesInAirVideos[mrNievesInAirIndex];
  const mrNievesCelebrationVideos = [
    createDeferredVideo("assets/colt-run-mr-nieves-celebration.mp4?v=20260717-celebration1"),
    createDeferredVideo("assets/colt-run-mr-nieves-celebration-02.mp4?v=20260723-celebration2"),
    createDeferredVideo("assets/colt-run-mr-nieves-celebration-03.mp4?v=20260723-celebration3"),
    createDeferredVideo("assets/colt-run-mr-nieves-celebration-04.mp4?v=20260726-celebration4")
  ];
  let mrNievesCelebrationIndex = 0;
  let lastMrNievesCelebrationIndex = -1;
  const getMrNievesCelebrationVideo = () => mrNievesCelebrationVideos[mrNievesCelebrationIndex];
  const mrNievesDeathVideos = [
    createDeferredVideo("assets/colt-run-mr-nieves-death.mp4?v=20260723-death2"),
    createDeferredVideo("assets/colt-run-mr-nieves-death-02.mp4?v=20260724-death3")
  ];
  let mrNievesDeathIndex = -1;
  const getMrNievesDeathVideo = () => mrNievesDeathVideos[Math.max(0, mrNievesDeathIndex)];
  const mrNievesJumpImage = new Image();
  mrNievesJumpImage.decoding = "async";
  mrNievesJumpImage.src = "assets/colt-run-mr-nieves-jump.jpg?v=20260717-jump1";
  const deathVideo = createDeferredVideo("assets/colt-run-death.mp4?v=20260706-death");
  const ensureCharacterMedia = character => {
    if (character === "mrsKoch") {
      mrsKochIdleVideos.forEach(video => ensureMediaSource(video));
      ensureMediaSource(mrsKochRunVideo);
      mrsKochJumpVideos.forEach(video => ensureMediaSource(video));
      mrsKochDeathVideos.forEach(video => ensureMediaSource(video));
      mrsKochCelebrationVideos.forEach(video => ensureMediaSource(video));
      mrsKochDeathAudios.forEach(audio => ensureMediaSource(audio));
      mrsKochCelebrationAudios.forEach(audio => ensureMediaSource(audio));
      return;
    }
    if (character === "mrsTrittel") {
      mrsTrittelIdleVideos.forEach(video => ensureMediaSource(video));
      ensureMediaSource(mrsTrittelRunVideo);
      mrsTrittelJumpVideos.forEach(video => ensureMediaSource(video));
      ensureMediaSource(mrsTrittelDeathVideo);
      mrsTrittelDeathAudios.forEach(audio => ensureMediaSource(audio));
      mrsTrittelCelebrationVideos.forEach(video => ensureMediaSource(video));
      mrsTrittelCelebrationAudios.forEach(audio => ensureMediaSource(audio));
      return;
    }
    if (character === "mrsLevandoske") {
      mrsLevandoskeIdleVideos.forEach(video => ensureMediaSource(video));
      ensureMediaSource(mrsLevandoskeRunVideo);
      mrsLevandoskeJumpVideos.forEach(video => ensureMediaSource(video));
      ensureMediaSource(mrsLevandoskeDeathVideo);
      mrsLevandoskeCelebrationVideos.forEach(video => ensureMediaSource(video));
      mrsLevandoskeCueAudios.forEach(audio => ensureMediaSource(audio));
      return;
    }
    if (character === "mrNieves") {
      mrNievesIdleVideos.forEach(video => ensureMediaSource(video, "metadata"));
      ensureMediaSource(mrNievesRunVideo, "metadata");
      mrNievesInAirVideos.forEach(video => ensureMediaSource(video, "metadata"));
      mrNievesCelebrationVideos.forEach(video => ensureMediaSource(video, "metadata"));
      mrNievesDeathVideos.forEach(video => ensureMediaSource(video, "metadata"));
      mrNievesDeathAudios.forEach(audio => ensureMediaSource(audio));
      mrNievesCelebrationAudios.forEach(audio => ensureMediaSource(audio));
      return;
    }
    coltIdleVideos.forEach(video => ensureMediaSource(video, "metadata"));
    ensureMediaSource(getColtIdleVideo());
    ensureMediaSource(runVideo, "metadata");
    ensureMediaSource(leapVideo, "metadata");
    ensureMediaSource(coltCelebrationVideo, "metadata");
    coltDeathAudios.forEach(audio => ensureMediaSource(audio));
    coltCelebrationAudios.forEach(audio => ensureMediaSource(audio));
  };
  const stagedMediaTimers = [];
  const scheduleMediaLoad = (media, delay) => {
    const timer = window.setTimeout(() => ensureMediaSource(media, "metadata"), delay);
    stagedMediaTimers.push(timer);
  };
  let animatedBackgroundReadyAt = Number.POSITIVE_INFINITY;
  const coinFrameSize = 96;
  const coinFrameCanvas = document.createElement("canvas");
  coinFrameCanvas.width = coinFrameSize;
  coinFrameCanvas.height = coinFrameSize;
  const coinFrameContext = coinFrameCanvas.getContext("2d", { willReadFrequently: true });
  let coinFrameStamp = -1;
  const flagFrameSize = 128;
  const flagFrameCanvas = document.createElement("canvas");
  flagFrameCanvas.width = flagFrameSize;
  flagFrameCanvas.height = flagFrameSize;
  const flagFrameContext = flagFrameCanvas.getContext("2d", { willReadFrequently: true });
  let flagFrameStamp = -1;
  // Retain the Colt's source pixel-art detail through chroma keying and
  // gameplay scaling instead of reducing each animation too early.
  const idleFrameWidth = 270;
  const idleFrameHeight = 183;
  const idleFrameCanvas = document.createElement("canvas");
  idleFrameCanvas.width = idleFrameWidth;
  idleFrameCanvas.height = idleFrameHeight;
  const idleFrameContext = idleFrameCanvas.getContext("2d", { willReadFrequently: true });
  const idleCropCanvas = document.createElement("canvas");
  const idleCropContext = idleCropCanvas.getContext("2d");
  if (idleFrameContext) idleFrameContext.imageSmoothingEnabled = false;
  if (idleCropContext) idleCropContext.imageSmoothingEnabled = false;
  const idleFrameStates = coltIdleVideos.map(() => ({
    stamp: -1,
    stableCrop: null
  }));
  const runFrameWidth = 330;
  const runFrameHeight = 192;
  const runFrameCanvas = document.createElement("canvas");
  runFrameCanvas.width = runFrameWidth;
  runFrameCanvas.height = runFrameHeight;
  const runFrameContext = runFrameCanvas.getContext("2d", { willReadFrequently: true });
  const runCropCanvas = document.createElement("canvas");
  const runCropContext = runCropCanvas.getContext("2d");
  if (runFrameContext) runFrameContext.imageSmoothingEnabled = false;
  if (runCropContext) runCropContext.imageSmoothingEnabled = false;
  let runFrameStamp = -1;
  let runStableCrop = null;
  const leapFrameWidth = 330;
  const leapFrameHeight = 225;
  const leapFrameCanvas = document.createElement("canvas");
  leapFrameCanvas.width = leapFrameWidth;
  leapFrameCanvas.height = leapFrameHeight;
  const leapFrameContext = leapFrameCanvas.getContext("2d", { willReadFrequently: true });
  const leapCropCanvas = document.createElement("canvas");
  const leapCropContext = leapCropCanvas.getContext("2d");
  if (leapFrameContext) leapFrameContext.imageSmoothingEnabled = false;
  if (leapCropContext) leapCropContext.imageSmoothingEnabled = false;
  const coltMotionFrameStates = {
    leap: { stamp: -1, crop: null },
    celebration: { stamp: -1, crop: null }
  };
  let coltMotionActiveFrameState = "";
  // Preserve more of the source pixel-art detail before the character is
  // chroma-keyed, cropped, and scaled onto the game surface.
  const mrNievesFrameWidth = 330;
  const mrNievesFrameHeight = 255;
  const mrNievesFrameCanvas = document.createElement("canvas");
  mrNievesFrameCanvas.width = mrNievesFrameWidth;
  mrNievesFrameCanvas.height = mrNievesFrameHeight;
  const mrNievesFrameContext = mrNievesFrameCanvas.getContext("2d", { willReadFrequently: true });
  const mrNievesCropCanvas = document.createElement("canvas");
  const mrNievesCropContext = mrNievesCropCanvas.getContext("2d", { willReadFrequently: true });
  if (mrNievesFrameContext) mrNievesFrameContext.imageSmoothingEnabled = false;
  if (mrNievesCropContext) mrNievesCropContext.imageSmoothingEnabled = false;
  const mrNievesFrameStates = {
    idle0: { stamp: -1, crop: null },
    idle1: { stamp: -1, crop: null },
    run: { stamp: -1, crop: null },
    jump: { stamp: -1, crop: null },
    inAir0: { stamp: -1, crop: null },
    inAir1: { stamp: -1, crop: null },
    celebration0: { stamp: -1, crop: null },
    celebration1: { stamp: -1, crop: null },
    celebration2: { stamp: -1, crop: null },
    celebration3: { stamp: -1, crop: null },
    death0: { stamp: -1, crop: null },
    death1: { stamp: -1, crop: null }
  };
  let mrNievesActiveFrameState = "";
  const deathFrameWidth = 345;
  const deathFrameHeight = 255;
  const deathFrameCanvas = document.createElement("canvas");
  deathFrameCanvas.width = deathFrameWidth;
  deathFrameCanvas.height = deathFrameHeight;
  const deathFrameContext = deathFrameCanvas.getContext("2d", { willReadFrequently: true });
  const deathCropCanvas = document.createElement("canvas");
  const deathCropContext = deathCropCanvas.getContext("2d");
  if (deathFrameContext) deathFrameContext.imageSmoothingEnabled = false;
  if (deathCropContext) deathCropContext.imageSmoothingEnabled = false;
  let deathFrameStamp = -1;
  let deathStableCrop = null;
  const gravity = 0.72;
  const moveSpeed = 4.7;
  const jumpPower = -13.2;
  const deathColtDrawScale = 0.9;
  const maxFairPlatformGap = 166;
  const upwardGapPenalty = 0.58;
  const lavaRockBaseInterval = 1560;
  const lavaRockMinInterval = 780;
  const lavaRockShowerBaseInterval = 8200;
  const lavaRockShowerMinInterval = 5200;
  const getLevelDurationSeconds = () => {
    const baseDuration = Math.min(105, 56 + level * 7);
    return Math.max(40, baseDuration * getDifficultySettings().levelTimeMultiplier);
  };
  const cleanLeaderboardName = name => {
    const cleaned = String(name || "").replace(/[^\w .'-]/g, "").trim().slice(0, 16);
    return cleaned || "Colt";
  };
  const formatRunTime = seconds => {
    const wholeSeconds = Math.max(0, Math.round(Number(seconds) || 0));
    const minutes = Math.floor(wholeSeconds / 60);
    const remainder = String(wholeSeconds % 60).padStart(2, "0");
    return `${minutes}:${remainder}`;
  };
  const compareLeaderboardEntries = (a, b) => (
    (Number(b.coins) || 0) - (Number(a.coins) || 0) ||
    (Number(a.seconds) || 0) - (Number(b.seconds) || 0) ||
    String(a.createdAt || "").localeCompare(String(b.createdAt || ""))
  );
  const normalizeDifficultyMode = mode => difficultyModeNames.includes(mode) ? mode : "medium";
  const getLeaderboardRows = mode => {
    const activeMode = normalizeDifficultyMode(mode);
    return leaderboard
      .filter(entry => entry.difficulty === activeMode)
      .sort(compareLeaderboardEntries)
      .slice(0, 10);
  };
  const normalizeLeaderboard = entries => {
    if (!Array.isArray(entries)) return [];
    return entries
      .map(entry => ({
        name: cleanLeaderboardName(entry.name),
        coins: Math.max(0, Math.round(Number(entry.coins) || 0)),
        seconds: Math.max(0, Math.round(Number(entry.seconds) || 0)),
        difficulty: normalizeDifficultyMode(entry.difficulty),
        createdAt: String(entry.createdAt || new Date().toISOString())
      }))
      .filter(entry => entry.coins > 0)
      .sort((a, b) => (
        normalizeDifficultyMode(a.difficulty).localeCompare(normalizeDifficultyMode(b.difficulty)) ||
        compareLeaderboardEntries(a, b)
      ));
  };
  const loadLeaderboard = () => {
    try {
      return normalizeLeaderboard(JSON.parse(localStorage.getItem(leaderboardStorageKey) || "[]"));
    } catch {
      return [];
    }
  };
  const saveLeaderboard = () => {
    localStorage.setItem(leaderboardStorageKey, JSON.stringify(normalizeLeaderboard(leaderboard)));
  };
  const updateLeaderboardPromptToggle = () => {
    if (!leaderboardPromptToggle) return;
    leaderboardPromptToggle.textContent = `Leaderboard Popups: ${leaderboardPromptsEnabled ? "On" : "Off"}`;
    leaderboardPromptToggle.setAttribute("aria-pressed", String(leaderboardPromptsEnabled));
  };
  const toggleLeaderboardPrompts = () => {
    leaderboardPromptsEnabled = !leaderboardPromptsEnabled;
    localStorage.setItem(leaderboardPromptsStorageKey, leaderboardPromptsEnabled ? "on" : "off");
    updateLeaderboardPromptToggle();
    syncGameStatus();
  };
  const leaderboardQualifies = (coins, seconds, mode = difficultyMode) => {
    if (coins <= 0) return false;
    const activeMode = normalizeDifficultyMode(mode);
    const candidate = { coins, seconds, difficulty: activeMode, createdAt: new Date().toISOString() };
    return normalizeLeaderboard([...leaderboard, candidate])
      .filter(entry => entry.difficulty === activeMode)
      .sort(compareLeaderboardEntries)
      .slice(0, 10)
      .some(entry => (
      entry.coins === candidate.coins &&
      entry.seconds === candidate.seconds &&
      entry.difficulty === candidate.difficulty &&
      entry.createdAt === candidate.createdAt
    ));
  };
  const renderLeaderboardList = () => {
    if (!leaderboardBody) return;
    activeLeaderboardMode = normalizeDifficultyMode(activeLeaderboardMode);
    const rows = getLeaderboardRows(activeLeaderboardMode);
    const modeLabel = difficultyModes[activeLeaderboardMode].label;
    const tabs = difficultyModeNames.map(mode => `
      <button
        type="button"
        data-colt-run="leaderboardMode"
        data-leaderboard-mode="${mode}"
        class="${mode === activeLeaderboardMode ? "is-active" : ""}"
        aria-pressed="${mode === activeLeaderboardMode ? "true" : "false"}"
      >${difficultyModes[mode].label}</button>
    `).join("");
    if (!rows.length) {
      leaderboardBody.innerHTML = `
        <div class="colt-run-leaderboard-tabs" role="group" aria-label="Leaderboard difficulty">${tabs}</div>
        <p class="colt-run-leaderboard-empty">No ${modeLabel} coin runs yet.</p>
      `;
    } else {
      leaderboardBody.innerHTML = `
        <div class="colt-run-leaderboard-tabs" role="group" aria-label="Leaderboard difficulty">${tabs}</div>
        <ol class="colt-run-leaderboard-list">
          ${rows.map(entry => `
            <li>
              <strong>${escapeHtml(entry.name)}</strong>
              <span>${entry.coins} coins</span>
              <em>${formatRunTime(entry.seconds)}</em>
            </li>
          `).join("")}
        </ol>
      `;
    }
    if (leaderboardForm) leaderboardForm.hidden = !pendingLeaderboardEntry;
    const closeButton = leaderboardPanel ? leaderboardPanel.querySelector('[data-colt-run="closeLeaderboard"]') : null;
    if (closeButton) {
      closeButton.disabled = false;
      closeButton.textContent = pendingLeaderboardEntry ? "Back" : "Close";
    }
  };
  const openLeaderboard = () => {
    if (!leaderboardPanel) return;
    activeLeaderboardMode = normalizeDifficultyMode(pendingLeaderboardEntry?.difficulty || difficultyMode);
    renderLeaderboardList();
    syncSharedLeaderboard();
    if (leaderboardPanel.hidden) leaderboardOpenedAt = performance.now();
    leaderboardPanel.hidden = false;
    if (pendingLeaderboardEntry && leaderboardNameInput) {
      leaderboardNameInput.value = "";
      setTimeout(() => leaderboardNameInput.focus({ preventScroll: true }), 0);
    }
  };
  const closeLeaderboard = () => {
    if (!leaderboardPanel) return;
    if (pendingLeaderboardEntry) {
      pendingLeaderboardEntry = null;
      if (leaderboardNameInput) leaderboardNameInput.value = "";
      if (leaderboardForm) leaderboardForm.hidden = true;
      syncGameStatus();
    }
    if (leaderboardOpenedAt && !won && !lost) {
      levelStart += performance.now() - leaderboardOpenedAt;
    }
    leaderboardOpenedAt = 0;
    leaderboardPanel.hidden = true;
    canvas.focus({ preventScroll: true });
  };
  const savePendingLeaderboardEntry = name => {
    if (!pendingLeaderboardEntry) return;
    const entryMode = normalizeDifficultyMode(pendingLeaderboardEntry.difficulty);
    const entry = {
      name: cleanLeaderboardName(name),
      coins: pendingLeaderboardEntry.coins,
      seconds: pendingLeaderboardEntry.seconds,
      difficulty: entryMode,
      createdAt: new Date().toISOString()
    };
    leaderboard = normalizeLeaderboard([
      ...leaderboard,
      entry
    ]);
    pendingLeaderboardEntry = null;
    activeLeaderboardMode = entryMode;
    saveLeaderboard();
    renderLeaderboardList();
    syncGameStatus();
    if (sharedBackend.enabled) {
      sharedBackend.submitLeaderboardEntry(entry).then(result => {
        leaderboard = normalizeLeaderboard(result && result.leaderboards);
        saveLeaderboard();
        if (leaderboardPanel && !leaderboardPanel.hidden) renderLeaderboardList();
      }).catch(() => {
        syncGameStatus();
      });
    }
    if (leaderboardNameInput) leaderboardNameInput.value = "";
  };
  let leaderboardSyncPromise = null;
  const syncSharedLeaderboard = () => {
    if (!sharedBackend.enabled) return Promise.resolve(leaderboard);
    if (leaderboardSyncPromise) return leaderboardSyncPromise;
    const localEntries = loadLeaderboard();
    const shouldImport = !localStorage.getItem(leaderboardMigrationKey) && localEntries.length > 0;
    leaderboardSyncPromise = (shouldImport
      ? sharedBackend.importLeaderboards(localEntries)
      : sharedBackend.loadLeaderboards())
      .then(result => {
        leaderboard = normalizeLeaderboard(result && result.leaderboards);
        saveLeaderboard();
        localStorage.setItem(leaderboardMigrationKey, "true");
        if (leaderboardPanel && !leaderboardPanel.hidden) renderLeaderboardList();
        return leaderboard;
      })
      .catch(() => leaderboard)
      .finally(() => {
        leaderboardSyncPromise = null;
      });
    return leaderboardSyncPromise;
  };
  leaderboard = loadLeaderboard();
  syncSharedLeaderboard();

  const setupAmbientBoost = () => {
    if (!AudioContextClass || ambientSourceNode) return;
    try {
      ambientAudioContext = new AudioContextClass();
      ambientSourceNode = ambientAudioContext.createMediaElementSource(ambientAudio);
      ambientGainNode = ambientAudioContext.createGain();
      ambientGainNode.gain.value = musicMuted ? 0 : ambientBoostGain;
      ambientSourceNode.connect(ambientGainNode);
      ambientGainNode.connect(ambientAudioContext.destination);
    } catch {
      ambientAudioContext = null;
      ambientGainNode = null;
      ambientSourceNode = null;
    }
  };
  const applyAmbientBoost = () => {
    if (ambientGainNode) ambientGainNode.gain.value = musicMuted ? 0 : ambientBoostGain;
  };
  const applyInGameMusicVolume = () => {
    const trackGain = currentInGameMusicTrack ? currentInGameMusicTrack.gain : 1;
    inGameMusic.volume = musicMuted ? 0 : Math.min(1, musicVolume * inGameMusicLayerVolume * trackGain);
    inGameMusic.muted = musicMuted;
  };
  const chooseNextInGameMusic = () => {
    const previousTrackId = currentInGameMusicTrack
      ? currentInGameMusicTrack.id
      : localStorage.getItem(lastInGameMusicTrackStorageKey);
    const nonRepeatingChoices = inGameMusicTracks.filter(track => track.id !== previousTrackId);
    const choices = nonRepeatingChoices.length ? nonRepeatingChoices : inGameMusicTracks;
    currentInGameMusicTrack = choices[Math.floor(Math.random() * choices.length)];
    localStorage.setItem(lastInGameMusicTrackStorageKey, currentInGameMusicTrack.id);
    inGameMusic.pause();
    inGameMusic.removeAttribute("src");
    inGameMusic.dataset.src = currentInGameMusicTrack.source;
    ensureMediaSource(inGameMusic);
    applyInGameMusicVolume();
  };
  const playInGameMusic = (advance = false) => {
    if (musicMuted || musicVolume <= 0) return;
    if (advance || inGameMusic.ended || !currentInGameMusicTrack || !inGameMusic.getAttribute("src")) {
      chooseNextInGameMusic();
    }
    inGameMusic.play().catch(() => {});
  };
  const onInGameMusicEnded = () => playInGameMusic(true);
  inGameMusic.addEventListener("ended", onInGameMusicEnded);
  const playColtRunAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    if (initialCharacterSelectionPending && characterSelectOpen) {
      inGameMusic.pause();
      ensureMediaSource(characterSelectMusic);
      characterSelectMusic.play().catch(() => {});
      return;
    }
    ensureMediaSource(ambientAudio);
    setupAmbientBoost();
    if (ambientAudioContext && ambientAudioContext.state === "suspended") {
      ambientAudioContext.resume().catch(() => {});
    }
    ambientAudio.play().catch(() => {});
    playInGameMusic();
  };
  const stopRunningAudio = () => {
    runningAudio.pause();
    mrNievesRunningAudio.pause();
    try {
      runningAudio.currentTime = 0;
      mrNievesRunningAudio.currentTime = 0;
    } catch {}
  };
  const gameplayCueAudios = [coinPickupAudio, getReadyAudio, nextLevelAudio];
  const stopAndRewindAudio = audio => {
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {}
  };
  const stopGameplayCues = () => gameplayCueAudios.forEach(stopAndRewindAudio);
  const playGameplayCue = audio => {
    if (musicMuted || musicVolume <= 0) return;
    ensureMediaSource(audio);
    try {
      audio.currentTime = 0;
    } catch {}
    audio.play().catch(() => {});
  };
  const playColtDeathAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = chooseNonRepeatingAudioIndex(
      coltDeathAudios.length,
      lastColtDeathAudioIndex
    );
    lastColtDeathAudioIndex = nextIndex;
    playExclusiveAudio(coltDeathAudios, nextIndex);
  };
  const playColtCelebrationAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = chooseNonRepeatingAudioIndex(
      coltCelebrationAudios.length,
      lastColtCelebrationAudioIndex
    );
    lastColtCelebrationAudioIndex = nextIndex;
    playExclusiveAudio(coltCelebrationAudios, nextIndex);
  };
  const chooseNonRepeatingAudioIndex = (audioCount, lastIndex) => {
    let nextIndex = Math.floor(Math.random() * audioCount);
    if (audioCount > 1 && nextIndex === lastIndex) {
      nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (audioCount - 1))) % audioCount;
    }
    return nextIndex;
  };
  const playExclusiveAudio = (audios, activeIndex) => {
    const activeAudio = audios[activeIndex];
    audios.forEach((audio, index) => {
      if (index === activeIndex) return;
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {}
    });
    ensureMediaSource(activeAudio);
    try {
      activeAudio.currentTime = 0;
    } catch {}
    activeAudio.play().catch(() => {});
  };
  const playMrNievesDeathAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = chooseNonRepeatingAudioIndex(
      mrNievesDeathAudios.length,
      lastMrNievesDeathAudioIndex
    );
    lastMrNievesDeathAudioIndex = nextIndex;
    playExclusiveAudio(mrNievesDeathAudios, nextIndex);
  };
  const playMrNievesCelebrationAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = chooseNonRepeatingAudioIndex(
      mrNievesCelebrationAudios.length,
      lastMrNievesCelebrationAudioIndex
    );
    lastMrNievesCelebrationAudioIndex = nextIndex;
    playExclusiveAudio(mrNievesCelebrationAudios, nextIndex);
  };
  const playMrsLevandoskeDeathAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = chooseNonRepeatingAudioIndex(
      mrsLevandoskeDeathAudios.length,
      lastMrsLevandoskeDeathAudioIndex
    );
    lastMrsLevandoskeDeathAudioIndex = nextIndex;
    playExclusiveAudio(mrsLevandoskeDeathAudios, nextIndex);
  };
  const playMrsLevandoskeCelebrationAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = chooseNonRepeatingAudioIndex(
      mrsLevandoskeCelebrationAudios.length,
      lastMrsLevandoskeCelebrationAudioIndex
    );
    lastMrsLevandoskeCelebrationAudioIndex = nextIndex;
    playExclusiveAudio(mrsLevandoskeCelebrationAudios, nextIndex);
  };
  const playMrsTrittelDeathAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = (lastMrsTrittelDeathAudioIndex + 1) % mrsTrittelDeathAudios.length;
    lastMrsTrittelDeathAudioIndex = nextIndex;
    playExclusiveAudio(mrsTrittelDeathAudios, nextIndex);
  };
  const playMrsTrittelCelebrationAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = (lastMrsTrittelCelebrationAudioIndex + 1) % mrsTrittelCelebrationAudios.length;
    lastMrsTrittelCelebrationAudioIndex = nextIndex;
    playExclusiveAudio(mrsTrittelCelebrationAudios, nextIndex);
  };
  const playMrsKochDeathAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = (lastMrsKochDeathAudioIndex + 1) % mrsKochDeathAudios.length;
    lastMrsKochDeathAudioIndex = nextIndex;
    playExclusiveAudio(mrsKochDeathAudios, nextIndex);
  };
  const playMrsKochCelebrationAudio = () => {
    if (musicMuted || musicVolume <= 0) return;
    const nextIndex = (lastMrsKochCelebrationAudioIndex + 1) % mrsKochCelebrationAudios.length;
    lastMrsKochCelebrationAudioIndex = nextIndex;
    playExclusiveAudio(mrsKochCelebrationAudios, nextIndex);
  };
  const syncRunningAudio = () => {
    const shouldRunAudio = !musicMuted && musicVolume > 0 && !won && !lost && player.state === "run";
    if (shouldRunAudio) {
      const usesHumanRunningAudio = selectedCharacter === "mrNieves"
        || selectedCharacter === "mrsLevandoske"
        || selectedCharacter === "mrsTrittel"
        || selectedCharacter === "mrsKoch";
      const activeRunningAudio = usesHumanRunningAudio ? mrNievesRunningAudio : runningAudio;
      const inactiveRunningAudio = usesHumanRunningAudio ? runningAudio : mrNievesRunningAudio;
      ensureMediaSource(activeRunningAudio);
      if (!inactiveRunningAudio.paused) {
        inactiveRunningAudio.pause();
        try {
          inactiveRunningAudio.currentTime = 0;
        } catch {}
      }
      if (activeRunningAudio.paused) activeRunningAudio.play().catch(() => {});
    } else if (!runningAudio.paused || !mrNievesRunningAudio.paused) {
      stopRunningAudio();
    }
  };
  const updateMusicVolumeUi = () => {
    const activeVolume = musicMuted ? 0 : musicVolume;
    const percent = Math.round(activeVolume * 100);
    if (musicVolumeSlider) {
      musicVolumeSlider.value = String(percent);
      musicVolumeSlider.style.setProperty("--volume", `${percent}%`);
    }
    if (musicToggleButton) {
      const speakerBody = '<path class="colt-run-speaker-body" d="M3.5 9h4l5-4v14l-5-4h-4Z"></path>';
      const lowWave = '<path d="M15.5 9.5c1.4 1.35 1.4 3.65 0 5"></path>';
      const highWave = '<path d="M18.5 7c3 2.7 3 7.3 0 10"></path>';
      const muteSlash = '<path d="m16 9 5 6m0-6-5 6"></path>';
      const soundMarks = percent <= 0 ? muteSlash : percent < 45 ? lowWave : `${lowWave}${highWave}`;
      musicToggleButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${speakerBody}${soundMarks}</svg>`;
      musicToggleButton.setAttribute("aria-label", percent <= 0 ? "Turn game audio on" : "Turn game audio off");
      musicToggleButton.classList.toggle("is-muted", percent <= 0);
    }
  };
  const applyMusicVolume = (persist = true) => {
    ambientAudio.volume = musicMuted ? 0 : musicVolume * ambientLayerVolume;
    ambientAudio.muted = musicMuted;
    applyInGameMusicVolume();
    characterSelectMusicTracks.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume * characterSelectMusicLayerVolume;
      audio.muted = musicMuted;
    });
    runningAudio.volume = musicMuted ? 0 : musicVolume * runningLayerVolume;
    runningAudio.muted = musicMuted;
    mrNievesRunningAudio.volume = musicMuted ? 0 : musicVolume * runningLayerVolume;
    mrNievesRunningAudio.muted = musicMuted;
    gameplayCueAudios.forEach((audio, index) => {
      audio.volume = musicMuted
        ? 0
        : Math.min(1, musicVolume * gameplayCueLayerVolume * gameplayCueVolumeMultipliers[index]);
      audio.muted = musicMuted;
    });
    coltDeathAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume * coltDeathLayerVolume;
      audio.muted = musicMuted;
    });
    coltCelebrationAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume * coltCelebrationLayerVolume;
      audio.muted = musicMuted;
    });
    mrNievesDeathAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume * mrNievesDeathLayerVolume;
      audio.muted = musicMuted;
    });
    mrNievesCelebrationAudios.forEach((audio, index) => {
      audio.volume = musicMuted
        ? 0
        : Math.min(1, musicVolume * mrNievesCelebrationLayerVolume * mrNievesCelebrationVolumeMultipliers[index]);
      audio.muted = musicMuted;
    });
    mrsLevandoskeCueAudios.forEach((audio, index) => {
      audio.volume = musicMuted ? 0 : Math.min(1, musicVolume * mrsLevandoskeCueVolumeMultipliers[index]);
      audio.muted = musicMuted;
    });
    mrsTrittelDeathAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume;
      audio.muted = musicMuted;
    });
    mrsTrittelCelebrationAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume;
      audio.muted = musicMuted;
    });
    mrsKochDeathAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume;
      audio.muted = musicMuted;
    });
    mrsKochCelebrationAudios.forEach(audio => {
      audio.volume = musicMuted ? 0 : musicVolume;
      audio.muted = musicMuted;
    });
    applyAmbientBoost();
    if (persist) localStorage.setItem(musicVolumeStorageKey, String(musicMuted ? 0 : musicVolume));
    updateMusicVolumeUi();
  };
  const setMusicVolumeFromSlider = value => {
    const nextVolume = Math.max(0, Math.min(1, Number(value) / 100 || 0));
    musicVolume = nextVolume;
    musicMuted = nextVolume <= 0;
    if (nextVolume > 0) lastAudibleMusicVolume = nextVolume;
    applyMusicVolume();
    if (musicMuted) {
      ambientAudio.pause();
      inGameMusic.pause();
      characterSelectMusicTracks.forEach(audio => audio.pause());
      stopRunningAudio();
      stopGameplayCues();
      coltDeathAudios.forEach(audio => audio.pause());
      coltCelebrationAudios.forEach(audio => audio.pause());
      mrNievesDeathAudios.forEach(audio => audio.pause());
      mrNievesCelebrationAudios.forEach(audio => audio.pause());
      mrsLevandoskeCueAudios.forEach(audio => audio.pause());
      mrsTrittelDeathAudios.forEach(audio => audio.pause());
      mrsTrittelCelebrationAudios.forEach(audio => audio.pause());
      mrsKochDeathAudios.forEach(audio => audio.pause());
      mrsKochCelebrationAudios.forEach(audio => audio.pause());
    }
    else playColtRunAudio();
  };
  const toggleMusic = () => {
    if (musicMuted || musicVolume <= 0) {
      musicMuted = false;
      musicVolume = lastAudibleMusicVolume || 0.42;
      applyMusicVolume();
      playColtRunAudio();
    } else {
      musicMuted = true;
      applyMusicVolume();
      ambientAudio.pause();
      inGameMusic.pause();
      characterSelectMusicTracks.forEach(audio => audio.pause());
      stopRunningAudio();
      stopGameplayCues();
      coltDeathAudios.forEach(audio => audio.pause());
      coltCelebrationAudios.forEach(audio => audio.pause());
      mrNievesDeathAudios.forEach(audio => audio.pause());
      mrNievesCelebrationAudios.forEach(audio => audio.pause());
      mrsLevandoskeCueAudios.forEach(audio => audio.pause());
      mrsTrittelDeathAudios.forEach(audio => audio.pause());
      mrsTrittelCelebrationAudios.forEach(audio => audio.pause());
      mrsKochDeathAudios.forEach(audio => audio.pause());
      mrsKochCelebrationAudios.forEach(audio => audio.pause());
    }
  };
  const onMusicVolumeInput = event => setMusicVolumeFromSlider(event.target.value);
  const onMusicVolumePointerDown = () => playColtRunAudio();
  applyMusicVolume(false);
  if (musicVolumeSlider) {
    musicVolumeSlider.addEventListener("input", onMusicVolumeInput);
    musicVolumeSlider.addEventListener("pointerdown", onMusicVolumePointerDown);
  }

  const keepCoinVideoPlaying = () => {
    ensureMediaSource(coinVideo, "metadata");
    if (!coinVideo.paused) return;
    coinVideo.play().catch(() => {});
  };

  const keepFlagVideoPlaying = () => {
    ensureMediaSource(flagVideo, "metadata");
    if (!flagVideo.paused) return;
    flagVideo.play().catch(() => {});
  };

  const keepIdleVideoPlaying = () => {
    const idleVideo = getColtIdleVideo();
    ensureMediaSource(idleVideo);
    if (!idleVideo.paused) return;
    idleVideo.play().catch(() => {});
  };

  const chooseColtIdleVideo = () => {
    coltIdleIndex = (coltIdleIndex + 1) % coltIdleVideos.length;
    const video = getColtIdleVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepRunVideoPlaying = () => {
    ensureMediaSource(runVideo);
    if (!runVideo.paused) return;
    runVideo.play().catch(() => {});
  };

  const keepLeapVideoPlaying = () => {
    ensureMediaSource(leapVideo);
    if (!leapVideo.paused) return;
    leapVideo.play().catch(() => {});
  };

  const keepColtCelebrationVideoPlaying = () => {
    ensureMediaSource(coltCelebrationVideo);
    if (!coltCelebrationVideo.paused) return;
    coltCelebrationVideo.play().catch(() => {});
  };

  const mrNievesIdlePlaybackProgress = new WeakMap();
  const keepMrNievesIdleVideoPlaying = () => {
    const mrNievesIdleVideo = getMrNievesIdleVideo();
    ensureMediaSource(mrNievesIdleVideo);
    const now = performance.now();
    const currentTime = Number.isFinite(mrNievesIdleVideo.currentTime) ? mrNievesIdleVideo.currentTime : 0;
    const previousProgress = mrNievesIdlePlaybackProgress.get(mrNievesIdleVideo);
    const playbackAdvanced = !previousProgress || Math.abs(currentTime - previousProgress.currentTime) > 0.01;
    if (mrNievesIdleVideo.paused || mrNievesIdleVideo.seeking || mrNievesIdleVideo.readyState < 2 || playbackAdvanced) {
      mrNievesIdlePlaybackProgress.set(mrNievesIdleVideo, { currentTime, checkedAt: now });
    } else if (!mrNievesIdleVideo.ended && now - previousProgress.checkedAt > 1100) {
      try {
        const duration = Number.isFinite(mrNievesIdleVideo.duration) ? mrNievesIdleVideo.duration : 0;
        mrNievesIdleVideo.currentTime = duration && currentTime >= duration - 0.08 ? 0 : currentTime + 0.001;
      } catch {}
      mrNievesIdlePlaybackProgress.set(mrNievesIdleVideo, {
        currentTime: mrNievesIdleVideo.currentTime,
        checkedAt: now
      });
      mrNievesIdleVideo.pause();
    }
    if (mrNievesIdleVideo.paused) mrNievesIdleVideo.play().catch(() => {});
  };

  const keepMrsLevandoskeIdleVideoPlaying = () => {
    const video = getMrsLevandoskeIdleVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const chooseMrsLevandoskeIdleVideo = () => {
    mrsLevandoskeIdleIndex = (mrsLevandoskeIdleIndex + 1) % mrsLevandoskeIdleVideos.length;
    const video = getMrsLevandoskeIdleVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const chooseMrsTrittelIdleVideo = () => {
    mrsTrittelIdleIndex = (mrsTrittelIdleIndex + 1) % mrsTrittelIdleVideos.length;
    const video = getMrsTrittelIdleVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrsTrittelIdleVideoPlaying = () => {
    let video = getMrsTrittelIdleVideo();
    ensureMediaSource(video);
    const reachedEnd = video.ended
      || (Number.isFinite(video.duration) && video.duration > 0 && video.currentTime >= video.duration - 0.05);
    if (reachedEnd) {
      video = chooseMrsTrittelIdleVideo();
      characterPlaybackKey = "";
    }
    if (video.paused) video.play().catch(() => {});
  };

  const keepMrsTrittelRunVideoPlaying = () => {
    ensureMediaSource(mrsTrittelRunVideo);
    if (mrsTrittelRunVideo.paused) mrsTrittelRunVideo.play().catch(() => {});
  };

  const restartMrsTrittelJumpVideo = () => {
    mrsTrittelJumpIndex = (mrsTrittelJumpIndex + 1) % mrsTrittelJumpVideos.length;
    const video = getMrsTrittelJumpVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    characterPlaybackKey = "";
    video.play().catch(() => {});
  };

  const keepMrsTrittelJumpVideoPlaying = () => {
    const video = getMrsTrittelJumpVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const keepMrsTrittelDeathVideoPlaying = () => {
    ensureMediaSource(mrsTrittelDeathVideo);
    if (mrsTrittelDeathVideo.paused && !mrsTrittelDeathVideo.ended) mrsTrittelDeathVideo.play().catch(() => {});
  };

  const keepMrsTrittelCelebrationVideoPlaying = () => {
    const video = getMrsTrittelCelebrationVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const chooseMrsTrittelCelebrationVideo = () => {
    mrsTrittelCelebrationIndex = (mrsTrittelCelebrationIndex + 1) % mrsTrittelCelebrationVideos.length;
    const video = getMrsTrittelCelebrationVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const chooseMrsKochIdleVideo = () => {
    mrsKochIdleIndex = (mrsKochIdleIndex + 1) % mrsKochIdleVideos.length;
    const video = getMrsKochIdleVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrsKochIdleVideoPlaying = () => {
    let video = getMrsKochIdleVideo();
    ensureMediaSource(video);
    const reachedEnd = video.ended
      || (Number.isFinite(video.duration) && video.duration > 0 && video.currentTime >= video.duration - 0.05);
    if (reachedEnd) {
      video = chooseMrsKochIdleVideo();
      characterPlaybackKey = "";
    }
    if (video.paused) video.play().catch(() => {});
  };

  const keepMrsKochRunVideoPlaying = () => {
    ensureMediaSource(mrsKochRunVideo);
    if (mrsKochRunVideo.paused) mrsKochRunVideo.play().catch(() => {});
  };

  const restartMrsKochJumpVideo = () => {
    mrsKochJumpIndex = (mrsKochJumpIndex + 1) % mrsKochJumpVideos.length;
    const video = getMrsKochJumpVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    characterPlaybackKey = "";
    video.play().catch(() => {});
  };

  const keepMrsKochJumpVideoPlaying = () => {
    const video = getMrsKochJumpVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const keepMrsKochDeathVideoPlaying = () => {
    const video = getMrsKochDeathVideo();
    ensureMediaSource(video);
    if (video.paused && !video.ended) video.play().catch(() => {});
  };

  const chooseMrsKochDeathVideo = () => {
    mrsKochDeathIndex = (mrsKochDeathIndex + 1) % mrsKochDeathVideos.length;
    const video = getMrsKochDeathVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrsKochCelebrationVideoPlaying = () => {
    const video = getMrsKochCelebrationVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const chooseMrsKochCelebrationVideo = () => {
    mrsKochCelebrationIndex = (mrsKochCelebrationIndex + 1) % mrsKochCelebrationVideos.length;
    const video = getMrsKochCelebrationVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrsLevandoskeRunVideoPlaying = () => {
    ensureMediaSource(mrsLevandoskeRunVideo);
    if (mrsLevandoskeRunVideo.paused) mrsLevandoskeRunVideo.play().catch(() => {});
  };

  const keepMrsLevandoskeJumpVideoPlaying = () => {
    const video = getMrsLevandoskeJumpVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const chooseMrsLevandoskeJumpVideo = () => {
    mrsLevandoskeJumpIndex = (mrsLevandoskeJumpIndex + 1) % mrsLevandoskeJumpVideos.length;
    const video = getMrsLevandoskeJumpVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrsLevandoskeDeathVideoPlaying = () => {
    ensureMediaSource(mrsLevandoskeDeathVideo);
    if (mrsLevandoskeDeathVideo.paused) mrsLevandoskeDeathVideo.play().catch(() => {});
  };

  const keepMrsLevandoskeCelebrationVideoPlaying = () => {
    const video = getMrsLevandoskeCelebrationVideo();
    ensureMediaSource(video);
    if (video.paused) video.play().catch(() => {});
  };

  const chooseMrsLevandoskeCelebrationVideo = () => {
    mrsLevandoskeCelebrationIndex = (mrsLevandoskeCelebrationIndex + 1) % mrsLevandoskeCelebrationVideos.length;
    const video = getMrsLevandoskeCelebrationVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrNievesRunVideoPlaying = () => {
    ensureMediaSource(mrNievesRunVideo);
    if (!mrNievesRunVideo.paused) return;
    mrNievesRunVideo.play().catch(() => {});
  };

  const keepMrNievesInAirVideoPlaying = () => {
    const mrNievesInAirVideo = getMrNievesInAirVideo();
    ensureMediaSource(mrNievesInAirVideo);
    if (!mrNievesInAirVideo.paused) return;
    mrNievesInAirVideo.play().catch(() => {});
  };

  const chooseMrNievesInAirVideo = () => {
    mrNievesInAirIndex = (mrNievesInAirIndex + 1) % mrNievesInAirVideos.length;
    const video = getMrNievesInAirVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrNievesCelebrationVideoPlaying = () => {
    const mrNievesCelebrationVideo = getMrNievesCelebrationVideo();
    ensureMediaSource(mrNievesCelebrationVideo);
    if (!mrNievesCelebrationVideo.paused) return;
    mrNievesCelebrationVideo.play().catch(() => {});
  };

  const chooseMrNievesIdleVideo = () => {
    let nextIndex = Math.floor(Math.random() * mrNievesIdleVideos.length);
    if (mrNievesIdleVideos.length > 1 && nextIndex === lastMrNievesIdleIndex) {
      nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (mrNievesIdleVideos.length - 1))) % mrNievesIdleVideos.length;
    }
    mrNievesIdleIndex = nextIndex;
    lastMrNievesIdleIndex = nextIndex;
    const video = getMrNievesIdleVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const chooseMrNievesCelebrationVideo = () => {
    let nextIndex = Math.floor(Math.random() * mrNievesCelebrationVideos.length);
    if (mrNievesCelebrationVideos.length > 1 && nextIndex === lastMrNievesCelebrationIndex) {
      nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (mrNievesCelebrationVideos.length - 1))) % mrNievesCelebrationVideos.length;
    }
    mrNievesCelebrationIndex = nextIndex;
    lastMrNievesCelebrationIndex = nextIndex;
    const video = getMrNievesCelebrationVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepMrNievesDeathVideoPlaying = () => {
    const mrNievesDeathVideo = getMrNievesDeathVideo();
    ensureMediaSource(mrNievesDeathVideo);
    if (!mrNievesDeathVideo.paused) return;
    mrNievesDeathVideo.play().catch(() => {});
  };

  const chooseMrNievesDeathVideo = () => {
    mrNievesDeathIndex = (mrNievesDeathIndex + 1) % mrNievesDeathVideos.length;
    const video = getMrNievesDeathVideo();
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
    } catch {}
    return video;
  };

  const keepDeathVideoPlaying = () => {
    ensureMediaSource(deathVideo);
    if (!deathVideo.paused) return;
    deathVideo.play().catch(() => {});
  };
  const characterAnimationVideos = [
    ...coltIdleVideos,
    runVideo,
    leapVideo,
    coltCelebrationVideo,
    ...mrNievesIdleVideos,
    ...mrsLevandoskeIdleVideos,
    ...mrsTrittelIdleVideos,
    mrsTrittelRunVideo,
    ...mrsTrittelJumpVideos,
    mrsTrittelDeathVideo,
    ...mrsTrittelCelebrationVideos,
    ...mrsKochIdleVideos,
    mrsKochRunVideo,
    ...mrsKochJumpVideos,
    ...mrsKochDeathVideos,
    ...mrsKochCelebrationVideos,
    mrsLevandoskeRunVideo,
    ...mrsLevandoskeJumpVideos,
    mrsLevandoskeDeathVideo,
    ...mrsLevandoskeCelebrationVideos,
    mrNievesRunVideo,
    ...mrNievesInAirVideos,
    ...mrNievesCelebrationVideos,
    ...mrNievesDeathVideos,
    deathVideo
  ];
  let characterPlaybackKey = "";
  const syncCharacterVideoPlayback = (force = false) => {
    let activeVideos = [];
    let nextKey = "hidden";
    if (!document.hidden) {
      if (characterSelectOpen) {
        nextKey = `character-select:${coltIdleIndex}:${mrNievesIdleIndex}:${mrsLevandoskeIdleIndex}:${mrsTrittelIdleIndex}:${mrsKochIdleIndex}`;
        activeVideos = [
          getColtIdleVideo(),
          getMrNievesIdleVideo(),
          getMrsLevandoskeIdleVideo(),
          getMrsTrittelIdleVideo(),
          getMrsKochIdleVideo()
        ];
      } else if (lost) {
        if (selectedCharacter === "mrNieves") {
          nextKey = `death:mrNieves:${mrNievesDeathIndex}`;
          activeVideos = [getMrNievesDeathVideo()];
        } else if (selectedCharacter === "mrsLevandoske") {
          nextKey = "death:mrsLevandoske";
          activeVideos = [mrsLevandoskeDeathVideo];
        } else if (selectedCharacter === "mrsTrittel") {
          nextKey = "death:mrsTrittel";
          activeVideos = [mrsTrittelDeathVideo];
        } else if (selectedCharacter === "mrsKoch") {
          nextKey = `death:mrsKoch:${mrsKochDeathIndex}`;
          activeVideos = [getMrsKochDeathVideo()];
        } else {
          nextKey = "death:colt";
          activeVideos = [deathVideo];
        }
      } else if (selectedCharacter === "mrsKoch") {
        nextKey = `mrsKoch:${player.state}`;
        if (player.state === "run") activeVideos = [mrsKochRunVideo];
        else if (player.state === "jumpPrep" || player.state === "leap") {
          nextKey = `mrsKoch:jump:${mrsKochJumpIndex}`;
          activeVideos = [getMrsKochJumpVideo()];
        } else if (player.state === "celebrate") {
          nextKey = `mrsKoch:celebrate:${mrsKochCelebrationIndex}`;
          activeVideos = [getMrsKochCelebrationVideo()];
        } else {
          nextKey = `mrsKoch:${player.state}:${mrsKochIdleIndex}`;
          activeVideos = [getMrsKochIdleVideo()];
        }
      } else if (selectedCharacter === "mrsTrittel") {
        nextKey = `mrsTrittel:${player.state}`;
        if (player.state === "run") activeVideos = [mrsTrittelRunVideo];
        else if (player.state === "jumpPrep" || player.state === "leap") {
          nextKey = `mrsTrittel:jump:${mrsTrittelJumpIndex}`;
          activeVideos = [getMrsTrittelJumpVideo()];
        } else if (player.state === "celebrate") {
          nextKey = `mrsTrittel:celebrate:${mrsTrittelCelebrationIndex}`;
          activeVideos = [getMrsTrittelCelebrationVideo()];
        } else {
          nextKey = `mrsTrittel:${player.state}:${mrsTrittelIdleIndex}`;
          activeVideos = [getMrsTrittelIdleVideo()];
        }
      } else if (selectedCharacter === "mrsLevandoske") {
        nextKey = `mrsLevandoske:${player.state}`;
        if (player.state === "run") activeVideos = [mrsLevandoskeRunVideo];
        else if (player.state === "jumpPrep" || player.state === "leap") {
          nextKey = `mrsLevandoske:jump:${mrsLevandoskeJumpIndex}`;
          activeVideos = [getMrsLevandoskeJumpVideo()];
        } else if (player.state === "celebrate") {
          nextKey = `mrsLevandoske:celebrate:${mrsLevandoskeCelebrationIndex}`;
          activeVideos = [getMrsLevandoskeCelebrationVideo()];
        } else {
          nextKey = `mrsLevandoske:idle:${mrsLevandoskeIdleIndex}`;
          activeVideos = [getMrsLevandoskeIdleVideo()];
        }
      } else if (selectedCharacter === "mrNieves") {
        nextKey = `mrNieves:${player.state}`;
        if (player.state === "run") activeVideos = [mrNievesRunVideo];
        else if (player.state === "leap") {
          nextKey = `mrNieves:leap:${mrNievesInAirIndex}`;
          activeVideos = [getMrNievesInAirVideo()];
        }
        else if (player.state === "celebrate") {
          nextKey = `mrNieves:celebrate:${mrNievesCelebrationIndex}`;
          activeVideos = [getMrNievesCelebrationVideo()];
        }
        else {
          nextKey = `mrNieves:idle:${mrNievesIdleIndex}`;
          activeVideos = [getMrNievesIdleVideo()];
        }
      } else if (player.state === "run") {
        nextKey = "colt:run";
        activeVideos = [runVideo];
      } else if (player.state === "leap") {
        nextKey = "colt:leap";
        activeVideos = [leapVideo];
      } else if (player.state === "celebrate") {
        nextKey = "colt:celebrate";
        activeVideos = [coltCelebrationVideo];
      } else if (player.state !== "jumpPrep") {
        nextKey = `colt:idle:${coltIdleIndex}`;
        activeVideos = [getColtIdleVideo()];
      } else {
        nextKey = "colt:jump-prep";
      }
    }
    if (!force && nextKey === characterPlaybackKey) return;
    characterPlaybackKey = nextKey;
    const activeVideoSet = new Set(activeVideos);
    characterAnimationVideos.forEach(video => {
      if (activeVideoSet.has(video)) {
        ensureMediaSource(video);
        if (video.paused) video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  };
  characterAnimationVideos.forEach(video => {
    video.addEventListener("canplay", () => syncCharacterVideoPlayback(true));
  });
  coltIdleVideos.forEach(video => {
    video.addEventListener("ended", () => {
      if (video !== getColtIdleVideo()) return;
      chooseColtIdleVideo();
      characterPlaybackKey = "";
      syncCharacterVideoPlayback(true);
    });
  });
  mrNievesIdleVideos.forEach(video => {
    video.addEventListener("ended", () => {
      if (video !== getMrNievesIdleVideo()) return;
      chooseMrNievesIdleVideo();
      characterPlaybackKey = "";
      syncCharacterVideoPlayback(true);
    });
  });
  mrsLevandoskeIdleVideos.forEach(video => {
    video.addEventListener("ended", () => {
      if (video !== getMrsLevandoskeIdleVideo()) return;
      chooseMrsLevandoskeIdleVideo();
      characterPlaybackKey = "";
      syncCharacterVideoPlayback(true);
    });
  });
  mrsTrittelIdleVideos.forEach(video => {
    video.addEventListener("ended", () => {
      if (video !== getMrsTrittelIdleVideo()) return;
      if (!characterSelectOpen && selectedCharacter === "mrsTrittel" && player.state === "celebrate") {
        try {
          video.currentTime = 0;
        } catch {}
        video.play().catch(() => {});
        return;
      }
      if (!characterSelectOpen && selectedCharacter !== "mrsTrittel") return;
      chooseMrsTrittelIdleVideo();
      characterPlaybackKey = "";
      syncCharacterVideoPlayback(true);
    });
  });
  mrsKochIdleVideos.forEach(video => {
    video.addEventListener("ended", () => {
      if (video !== getMrsKochIdleVideo()) return;
      if (!characterSelectOpen && selectedCharacter !== "mrsKoch") return;
      chooseMrsKochIdleVideo();
      characterPlaybackKey = "";
      syncCharacterVideoPlayback(true);
    });
  });
  const getLavaRockVideoSpecial = index => lavaRockVideoSpecials[index] || lavaRockVideoSpecials[0];

  const keepLavaRockVideoSpecialPlaying = (index = 0) => {
    const video = getLavaRockVideoSpecial(index);
    ensureMediaSource(video);
    if (!video || !video.paused) return;
    video.play().catch(() => {});
  };
  lavaRockVideoSpecials.forEach((video, index) => {
    video.addEventListener("canplay", () => {
      if (!document.hidden && fallingLavaRocks.some(rock => rock.videoSpecial && rock.videoSpecialIndex === index)) {
        keepLavaRockVideoSpecialPlaying(index);
      }
    });
  });

  const keepBackgroundVideoPlaying = video => {
    ensureMediaSource(video, "metadata");
    if (!video || !video.paused) return;
    video.play().catch(() => {});
  };
  animatedBackgroundVideos.forEach((video, index) => {
    video.addEventListener("canplay", () => {
      if (!document.hidden && index === currentBackgroundIndex) keepBackgroundVideoPlaying(video);
      else if (!video.paused) video.pause();
    });
  });

  const getTransparentCoinFrame = () => {
    if (coinVideo.readyState < 2 || !coinFrameContext) return null;
    const frameStamp = getDecodedVideoFrameStamp(coinVideo);
    if (frameStamp === coinFrameStamp) return coinFrameCanvas;
    const sourceW = coinVideo.videoWidth || coinFrameSize;
    const sourceH = coinVideo.videoHeight || coinFrameSize;
    const sourceRatio = sourceW / sourceH;
    let sx = 0;
    let sy = 0;
    let sw = sourceW;
    let sh = sourceH;
    if (sourceRatio > 1) {
      sw = sourceH;
      sx = (sourceW - sw) / 2;
    } else if (sourceRatio < 1) {
      sh = sourceW;
      sy = (sourceH - sh) / 2;
    }
    coinFrameContext.clearRect(0, 0, coinFrameSize, coinFrameSize);
    coinFrameContext.drawImage(coinVideo, sx, sy, sw, sh, 0, 0, coinFrameSize, coinFrameSize);
    const frame = coinFrameContext.getImageData(0, 0, coinFrameSize, coinFrameSize);
    const pixels = frame.data;
    const center = coinFrameSize / 2;
    const coinRadius = coinFrameSize * 0.49;
    const softEdge = coinFrameSize * 0.025;
    for (let index = 0; index < pixels.length; index += 4) {
      const pixelIndex = index / 4;
      const pixelX = pixelIndex % coinFrameSize;
      const pixelY = Math.floor(pixelIndex / coinFrameSize);
      const distanceFromCenter = Math.hypot(pixelX - center, pixelY - center);
      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const whiteBackdrop = average > 214 && brightest - darkest < 58;
      if (whiteBackdrop) {
        pixels[index + 3] = 0;
      } else if (distanceFromCenter > coinRadius) {
        pixels[index + 3] = 0;
      } else if (distanceFromCenter > coinRadius - softEdge) {
        const fade = Math.max(0, Math.min(1, (coinRadius - distanceFromCenter) / softEdge));
        pixels[index + 3] = Math.round(pixels[index + 3] * fade);
      }
    }
    coinFrameContext.putImageData(frame, 0, 0);
    coinFrameStamp = frameStamp;
    return coinFrameCanvas;
  };

  const getTransparentFlagFrame = () => {
    if (flagVideo.readyState < 2 || !flagFrameContext) return null;
    const frameStamp = getDecodedVideoFrameStamp(flagVideo);
    if (frameStamp === flagFrameStamp) return flagFrameCanvas;
    const sourceW = flagVideo.videoWidth || flagFrameSize;
    const sourceH = flagVideo.videoHeight || flagFrameSize;
    const sourceRatio = sourceW / sourceH;
    let drawW = flagFrameSize;
    let drawH = flagFrameSize;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > 1) {
      drawH = flagFrameSize / sourceRatio;
      drawY = (flagFrameSize - drawH) / 2;
    } else if (sourceRatio < 1) {
      drawW = flagFrameSize * sourceRatio;
      drawX = (flagFrameSize - drawW) / 2;
    }
    flagFrameContext.clearRect(0, 0, flagFrameSize, flagFrameSize);
    flagFrameContext.drawImage(flagVideo, drawX, drawY, drawW, drawH);
    const frame = flagFrameContext.getImageData(0, 0, flagFrameSize, flagFrameSize);
    const pixels = frame.data;
    const isBackgroundPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const paleBackdrop = average > 150 && brightest - darkest < 118;
      const whiteBackdrop = average > 214 && brightest - darkest < 70;
      return paleBackdrop || whiteBackdrop;
    };
    const transparent = new Uint8Array(flagFrameSize * flagFrameSize);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= flagFrameSize || y < 0 || y >= flagFrameSize) return;
      const pixelIndex = y * flagFrameSize + x;
      if (transparent[pixelIndex] || !isBackgroundPixel(pixelIndex)) return;
      transparent[pixelIndex] = 1;
      queue.push(pixelIndex);
    };
    for (let i = 0; i < flagFrameSize; i += 1) {
      addPixel(i, 0);
      addPixel(i, flagFrameSize - 1);
      addPixel(0, i);
      addPixel(flagFrameSize - 1, i);
    }
    while (queue.length) {
      const pixelIndex = queue.pop();
      const x = pixelIndex % flagFrameSize;
      const y = Math.floor(pixelIndex / flagFrameSize);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let pixelIndex = 0; pixelIndex < transparent.length; pixelIndex += 1) {
      const offset = pixelIndex * 4;
      const x = pixelIndex % flagFrameSize;
      const y = Math.floor(pixelIndex / flagFrameSize);
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const lowColorRange = brightest - darkest < 112;
      const protectEmblem = x > 45 && x < 78 && y > 40 && y < 82;
      const protectFlag = red > green * 1.12 && red > blue * 1.08 && red > 68;
      const protectDarkPole = average < 82 && darkest < 64;
      if (transparent[pixelIndex] || (!protectEmblem && !protectFlag && !protectDarkPole && average > 136 && lowColorRange)) {
        pixels[offset + 3] = 0;
      }
    }
    flagFrameContext.putImageData(frame, 0, 0);
    flagFrameStamp = frameStamp;
    return flagFrameCanvas;
  };

  const cleanColtBackdropHalo = (pixels, width, height, protectPaleDetails = false) => {
    const isProtectedColtPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      if (pixels[offset + 3] < 16) return false;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const chroma = brightest - darkest;
      const vividColtRed = red > 66 && red > green * 1.6 && red > blue * 1.4 && chroma > 50;
      const deepColtRed = red > 38 && red > green * 1.9 && red > blue * 1.6 && chroma > 34;
      const redHighlight = red > 120 && red > green * 1.35 && red > blue * 1.25;
      const blackOutline = average < 20 || (average < 34 && darkest < 24 && chroma < 12);
      const silverHoof = average > 54 && average < 170 && chroma < 54 && green >= red - 18 && blue >= red - 12;
      const paleMarking =
        protectPaleDetails &&
        average > 92 &&
        red > 104 &&
        green > 52 &&
        blue > 48 &&
        red > green * 1.03 &&
        red > blue * 1.03;
      return vividColtRed || deepColtRed || redHighlight || blackOutline || silverHoof || paleMarking;
    };
    const isResidualBackdrop = pixelIndex => {
      const offset = pixelIndex * 4;
      if (pixels[offset + 3] < 16 || isProtectedColtPixel(pixelIndex)) return false;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const chroma = brightest - darkest;
      const muddyBrown = average > 12 && average < 188 && red >= green * 1.08 && red >= blue * 1.12 && chroma < 88;
      const mutedGray = average > 20 && average < 170 && chroma < 45;
      return muddyBrown || mutedGray;
    };
    for (let pass = 0; pass < 12; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex += 1) {
        if (!isResidualBackdrop(pixelIndex)) continue;
        const x = pixelIndex % width;
        const y = Math.floor(pixelIndex / width);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= width || nextY < 0 || nextY >= height || pixels[(nextY * width + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      if (!toClear.length) break;
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    const interiorResiduals = [];
    for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex += 1) {
      if (!isResidualBackdrop(pixelIndex)) continue;
      interiorResiduals.push(pixelIndex);
    }
    interiorResiduals.forEach(pixelIndex => {
      pixels[pixelIndex * 4 + 3] = 0;
    });
  };

  const cleanIdleGreenScreenSpill = (pixels, width, height, clearInterior = false) => {
    const isResidualGreen = pixelIndex => {
      const offset = pixelIndex * 4;
      if (pixels[offset + 3] < 16) return false;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      return (
        green > 32 &&
        green > red * 1.08 &&
        green > blue * 1.04 &&
        green - red > 7
      );
    };
    const isObviousGreen = pixelIndex => {
      const offset = pixelIndex * 4;
      if (pixels[offset + 3] < 16) return false;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      return (
        green > 54 &&
        green > red * 1.22 &&
        green > blue * 1.12 &&
        green - red > 20
      );
    };
    for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex += 1) {
      if (isObviousGreen(pixelIndex)) pixels[pixelIndex * 4 + 3] = 0;
    }
    for (let pass = 0; pass < 4; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex += 1) {
        if (!isResidualGreen(pixelIndex)) continue;
        const x = pixelIndex % width;
        const y = Math.floor(pixelIndex / width);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (
              nextX < 0 ||
              nextX >= width ||
              nextY < 0 ||
              nextY >= height ||
              pixels[(nextY * width + nextX) * 4 + 3] < 16
            ) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      if (!toClear.length) break;
      toClear.forEach(pixelIndex => {
        pixels[pixelIndex * 4 + 3] = 0;
      });
    }
    if (!clearInterior) return;
    for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex += 1) {
      if (isResidualGreen(pixelIndex)) pixels[pixelIndex * 4 + 3] = 0;
    }
  };

  const getTransparentIdleFrame = () => {
    const idleVideo = getColtIdleVideo();
    const idleFrameState = idleFrameStates[coltIdleIndex];
    if (idleVideo.readyState < 2 || !idleFrameContext) return null;
    const frameStamp = getDecodedVideoFrameStamp(idleVideo);
    if (frameStamp === idleFrameState.stamp) return idleFrameCanvas;
    const sourceW = idleVideo.videoWidth || idleFrameWidth;
    const sourceH = idleVideo.videoHeight || idleFrameHeight;
    const sourceRatio = sourceW / sourceH;
    const targetRatio = idleFrameWidth / idleFrameHeight;
    let drawW = idleFrameWidth;
    let drawH = idleFrameHeight;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > targetRatio) {
      drawH = idleFrameWidth / sourceRatio;
      drawY = (idleFrameHeight - drawH) / 2;
    } else if (sourceRatio < targetRatio) {
      drawW = idleFrameHeight * sourceRatio;
      drawX = (idleFrameWidth - drawW) / 2;
    }
    idleFrameContext.clearRect(0, 0, idleFrameWidth, idleFrameHeight);
    idleFrameContext.drawImage(idleVideo, drawX, drawY, drawW, drawH);
    const frame = idleFrameContext.getImageData(0, 0, idleFrameWidth, idleFrameHeight);
    const pixels = frame.data;
    const isBackgroundPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.58 && red > blue * 1.48 && red > 82;
      const blackInk = average < 31 && darkest < 20;
      const greenScreen = green > 70 && green > red * 1.35 && green > blue * 1.18 && green - red > 35;
      const lowSaturation = brightest - darkest < 112;
      const mutedWarmGray = red > green && red > blue && red - green < 70 && red - blue < 86;
      return greenScreen || (!vividColtRed && !blackInk && average > 32 && (lowSaturation || mutedWarmGray));
    };
    const transparent = new Uint8Array(idleFrameWidth * idleFrameHeight);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= idleFrameWidth || y < 0 || y >= idleFrameHeight) return;
      const pixelIndex = y * idleFrameWidth + x;
      if (transparent[pixelIndex] || !isBackgroundPixel(pixelIndex)) return;
      transparent[pixelIndex] = 1;
      queue.push(pixelIndex);
    };
    for (let x = 0; x < idleFrameWidth; x += 1) {
      addPixel(x, 0);
      addPixel(x, idleFrameHeight - 1);
    }
    for (let y = 0; y < idleFrameHeight; y += 1) {
      addPixel(0, y);
      addPixel(idleFrameWidth - 1, y);
    }
    while (queue.length) {
      const pixelIndex = queue.pop();
      const x = pixelIndex % idleFrameWidth;
      const y = Math.floor(pixelIndex / idleFrameWidth);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let pixelIndex = 0; pixelIndex < transparent.length; pixelIndex += 1) {
      if (!transparent[pixelIndex]) continue;
      pixels[pixelIndex * 4 + 3] = 0;
    }
    const grayCandidate = pixelIndex => {
      if (pixels[pixelIndex * 4 + 3] < 16) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.6 && red > blue * 1.5 && red > 84;
      const blackInk = average < 31 && darkest < 20;
      const greenScreen = green > 64 && green > red * 1.28 && green > blue * 1.12 && green - red > 28;
      const mutedWarmGray = red > green && red > blue && red - green < 76 && red - blue < 92;
      const paleColtDetail =
        average > 92 &&
        red > 104 &&
        green > 52 &&
        blue > 48 &&
        red > green * 1.03 &&
        red > blue * 1.03;
      return greenScreen || (!vividColtRed && !blackInk && !paleColtDetail && average > 36 && (brightest - darkest < 106 || mutedWarmGray));
    };
    const seen = new Uint8Array(idleFrameWidth * idleFrameHeight);
    for (let pixelIndex = 0; pixelIndex < seen.length; pixelIndex += 1) {
      if (seen[pixelIndex] || !grayCandidate(pixelIndex)) continue;
      const queue = [pixelIndex];
      const component = [];
      seen[pixelIndex] = 1;
      while (queue.length) {
        const current = queue.pop();
        component.push(current);
        const x = current % idleFrameWidth;
        const y = Math.floor(current / idleFrameWidth);
        [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([nextX, nextY]) => {
          if (nextX < 0 || nextX >= idleFrameWidth || nextY < 0 || nextY >= idleFrameHeight) return;
          const next = nextY * idleFrameWidth + nextX;
          if (seen[next] || !grayCandidate(next)) return;
          seen[next] = 1;
          queue.push(next);
        });
      }
      if (component.length < 18) continue;
      component.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    for (let pass = 0; pass < 2; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < idleFrameWidth * idleFrameHeight; pixelIndex += 1) {
        if (!grayCandidate(pixelIndex)) continue;
        const x = pixelIndex % idleFrameWidth;
        const y = Math.floor(pixelIndex / idleFrameWidth);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= idleFrameWidth || nextY < 0 || nextY >= idleFrameHeight) {
              touchesTransparent = true;
              break;
            }
            if (pixels[(nextY * idleFrameWidth + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    cleanColtBackdropHalo(pixels, idleFrameWidth, idleFrameHeight, true);
    cleanIdleGreenScreenSpill(pixels, idleFrameWidth, idleFrameHeight, true);
    idleFrameContext.putImageData(frame, 0, 0);
    let minX = idleFrameWidth;
    let minY = idleFrameHeight;
    let maxX = 0;
    let maxY = 0;
    for (let pixelIndex = 0; pixelIndex < pixels.length; pixelIndex += 4) {
      if (pixels[pixelIndex + 3] < 16) continue;
      const point = pixelIndex / 4;
      const x = point % idleFrameWidth;
      const y = Math.floor(point / idleFrameWidth);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    if (!idleFrameState.stableCrop && maxX > minX && maxY > minY) {
      const padding = 1;
      idleFrameState.stableCrop = {
        x: Math.max(0, minX - padding),
        y: Math.max(0, minY - padding),
        w: Math.min(idleFrameWidth - 1, maxX + padding) - Math.max(0, minX - padding) + 1,
        h: Math.min(idleFrameHeight - 1, maxY + padding) - Math.max(0, minY - padding) + 1
      };
    }
    if (idleFrameState.stableCrop && idleCropContext) {
      const cropW = idleFrameState.stableCrop.w;
      const cropH = idleFrameState.stableCrop.h;
      idleCropCanvas.width = cropW;
      idleCropCanvas.height = cropH;
      idleCropContext.clearRect(0, 0, cropW, cropH);
      idleCropContext.putImageData(idleFrameContext.getImageData(idleFrameState.stableCrop.x, idleFrameState.stableCrop.y, cropW, cropH), 0, 0);
      const cropRatio = cropW / cropH;
      const frameRatio = idleFrameWidth / idleFrameHeight;
      let fitW = idleFrameWidth;
      let fitH = idleFrameHeight;
      let fitX = 0;
      let fitY = 0;
      if (cropRatio > frameRatio) {
        fitH = idleFrameWidth / cropRatio;
        fitY = idleFrameHeight - fitH;
      } else {
        fitW = idleFrameHeight * cropRatio;
        fitX = (idleFrameWidth - fitW) / 2;
      }
      idleFrameContext.clearRect(0, 0, idleFrameWidth, idleFrameHeight);
      idleFrameContext.drawImage(idleCropCanvas, fitX, fitY, fitW, fitH);
    }
    idleFrameState.stamp = frameStamp;
    return idleFrameCanvas;
  };

  const getTransparentRunFrame = () => {
    if (runVideo.readyState < 2 || !runFrameContext) return null;
    const frameStamp = getDecodedVideoFrameStamp(runVideo);
    if (frameStamp === runFrameStamp) return runFrameCanvas;
    const sourceW = runVideo.videoWidth || runFrameWidth;
    const sourceH = runVideo.videoHeight || runFrameHeight;
    const sourceRatio = sourceW / sourceH;
    const targetRatio = runFrameWidth / runFrameHeight;
    let drawW = runFrameWidth;
    let drawH = runFrameHeight;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > targetRatio) {
      drawH = runFrameWidth / sourceRatio;
      drawY = (runFrameHeight - drawH) / 2;
    } else if (sourceRatio < targetRatio) {
      drawW = runFrameHeight * sourceRatio;
      drawX = (runFrameWidth - drawW) / 2;
    }
    runFrameContext.clearRect(0, 0, runFrameWidth, runFrameHeight);
    runFrameContext.drawImage(runVideo, drawX, drawY, drawW, drawH);
    const frame = runFrameContext.getImageData(0, 0, runFrameWidth, runFrameHeight);
    const pixels = frame.data;
    const isBackgroundPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.48 && red > blue * 1.38 && red > 76;
      const blackInk = average < 34 && darkest < 24;
      const lowSaturation = brightest - darkest < 116;
      const mutedWarmGray = red > green && red > blue && red - green < 74 && red - blue < 90;
      return !vividColtRed && !blackInk && average > 34 && (lowSaturation || mutedWarmGray);
    };
    const transparent = new Uint8Array(runFrameWidth * runFrameHeight);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= runFrameWidth || y < 0 || y >= runFrameHeight) return;
      const pixelIndex = y * runFrameWidth + x;
      if (transparent[pixelIndex] || !isBackgroundPixel(pixelIndex)) return;
      transparent[pixelIndex] = 1;
      queue.push(pixelIndex);
    };
    for (let x = 0; x < runFrameWidth; x += 1) {
      addPixel(x, 0);
      addPixel(x, runFrameHeight - 1);
    }
    for (let y = 0; y < runFrameHeight; y += 1) {
      addPixel(0, y);
      addPixel(runFrameWidth - 1, y);
    }
    while (queue.length) {
      const pixelIndex = queue.pop();
      const x = pixelIndex % runFrameWidth;
      const y = Math.floor(pixelIndex / runFrameWidth);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let pixelIndex = 0; pixelIndex < transparent.length; pixelIndex += 1) {
      if (!transparent[pixelIndex]) continue;
      pixels[pixelIndex * 4 + 3] = 0;
    }
    const edgeBackgroundPixel = pixelIndex => {
      if (pixels[pixelIndex * 4 + 3] < 16) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.52 && red > blue * 1.42 && red > 80;
      const blackInk = average < 31 && darkest < 22;
      return !vividColtRed && !blackInk && average > 44 && brightest - darkest < 96;
    };
    for (let pass = 0; pass < 2; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < runFrameWidth * runFrameHeight; pixelIndex += 1) {
        if (!edgeBackgroundPixel(pixelIndex)) continue;
        const x = pixelIndex % runFrameWidth;
        const y = Math.floor(pixelIndex / runFrameWidth);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= runFrameWidth || nextY < 0 || nextY >= runFrameHeight) {
              touchesTransparent = true;
              break;
            }
            if (pixels[(nextY * runFrameWidth + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    const interiorBackgroundPixel = pixelIndex => {
      if (pixels[pixelIndex * 4 + 3] < 16) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.5 && red > blue * 1.42 && red > 90;
      const brightHighlight = red > 166 && green > 62 && blue > 56;
      const blackInk = average < 38 && darkest < 28;
      const hoofGray = average > 74 && average < 146 && brightest - darkest < 62 && blue >= red - 20;
      const dullBrownGray = average > 34 && average < 170 && brightest - darkest < 150 && red >= green - 20 && red >= blue - 20;
      return !vividColtRed && !brightHighlight && !blackInk && !hoofGray && dullBrownGray;
    };
    const seenInterior = new Uint8Array(runFrameWidth * runFrameHeight);
    for (let pixelIndex = 0; pixelIndex < seenInterior.length; pixelIndex += 1) {
      if (seenInterior[pixelIndex] || !interiorBackgroundPixel(pixelIndex)) continue;
      const queue = [pixelIndex];
      const component = [];
      seenInterior[pixelIndex] = 1;
      while (queue.length) {
        const current = queue.pop();
        component.push(current);
        const x = current % runFrameWidth;
        const y = Math.floor(current / runFrameWidth);
        [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([nextX, nextY]) => {
          if (nextX < 0 || nextX >= runFrameWidth || nextY < 0 || nextY >= runFrameHeight) return;
          const next = nextY * runFrameWidth + nextX;
          if (seenInterior[next] || !interiorBackgroundPixel(next)) return;
          seenInterior[next] = 1;
          queue.push(next);
        });
      }
      if (component.length > 0 && component.length < 2600) {
        component.forEach(index => {
          pixels[index * 4 + 3] = 0;
        });
      }
    }
    for (let pass = 0; pass < 2; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < runFrameWidth * runFrameHeight; pixelIndex += 1) {
        if (!interiorBackgroundPixel(pixelIndex)) continue;
        const x = pixelIndex % runFrameWidth;
        const y = Math.floor(pixelIndex / runFrameWidth);
        let nearbyTransparent = 0;
        for (let dy = -2; dy <= 2; dy += 1) {
          for (let dx = -2; dx <= 2; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= runFrameWidth || nextY < 0 || nextY >= runFrameHeight) continue;
            if (pixels[(nextY * runFrameWidth + nextX) * 4 + 3] < 16) nearbyTransparent += 1;
          }
        }
        if (nearbyTransparent >= 2) toClear.push(pixelIndex);
      }
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    cleanColtBackdropHalo(pixels, runFrameWidth, runFrameHeight);
    runFrameContext.putImageData(frame, 0, 0);
    let minX = runFrameWidth;
    let minY = runFrameHeight;
    let maxX = 0;
    let maxY = 0;
    for (let pixelIndex = 0; pixelIndex < pixels.length; pixelIndex += 4) {
      if (pixels[pixelIndex + 3] < 16) continue;
      const point = pixelIndex / 4;
      const x = point % runFrameWidth;
      const y = Math.floor(point / runFrameWidth);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    if (maxX > minX && maxY > minY) {
      const leftPadding = 10;
      const rightPadding = 20;
      const verticalPadding = 4;
      const nextCrop = {
        x: Math.max(0, minX - leftPadding),
        y: Math.max(0, minY - verticalPadding),
        w: Math.min(runFrameWidth - 1, maxX + rightPadding) - Math.max(0, minX - leftPadding) + 1,
        h: Math.min(runFrameHeight - 1, maxY + verticalPadding) - Math.max(0, minY - verticalPadding) + 1
      };
      if (!runStableCrop) {
        runStableCrop = nextCrop;
      } else {
        const cropX = Math.min(runStableCrop.x, nextCrop.x);
        const cropY = Math.min(runStableCrop.y, nextCrop.y);
        const cropMaxX = Math.max(runStableCrop.x + runStableCrop.w - 1, nextCrop.x + nextCrop.w - 1);
        const cropMaxY = Math.max(runStableCrop.y + runStableCrop.h - 1, nextCrop.y + nextCrop.h - 1);
        runStableCrop = {
          x: cropX,
          y: cropY,
          w: cropMaxX - cropX + 1,
          h: cropMaxY - cropY + 1
        };
      }
    }
    if (runStableCrop && runCropContext) {
      const cropW = runStableCrop.w;
      const cropH = runStableCrop.h;
      runCropCanvas.width = cropW;
      runCropCanvas.height = cropH;
      runCropContext.clearRect(0, 0, cropW, cropH);
      runCropContext.putImageData(runFrameContext.getImageData(runStableCrop.x, runStableCrop.y, cropW, cropH), 0, 0);
      const cropRatio = cropW / cropH;
      const frameRatio = runFrameWidth / runFrameHeight;
      let fitW = runFrameWidth;
      let fitH = runFrameHeight;
      let fitX = 0;
      let fitY = 0;
      if (cropRatio > frameRatio) {
        fitH = runFrameWidth / cropRatio;
        fitY = runFrameHeight - fitH;
      } else {
        fitW = runFrameHeight * cropRatio;
        fitX = (runFrameWidth - fitW) / 2;
      }
      runFrameContext.clearRect(0, 0, runFrameWidth, runFrameHeight);
      runFrameContext.drawImage(runCropCanvas, fitX, fitY, fitW, fitH);
    }
    runFrameStamp = frameStamp;
    return runFrameCanvas;
  };

  const getTransparentLeapFrame = (sourceVideo = leapVideo, frameStateKey = "leap") => {
    if (sourceVideo.readyState < 2 || !leapFrameContext) return null;
    const frameState = coltMotionFrameStates[frameStateKey] || coltMotionFrameStates.leap;
    const frameStamp = getDecodedVideoFrameStamp(sourceVideo);
    if (frameStamp === frameState.stamp && coltMotionActiveFrameState === frameStateKey) return leapFrameCanvas;
    const sourceW = sourceVideo.videoWidth || leapFrameWidth;
    const sourceH = sourceVideo.videoHeight || leapFrameHeight;
    const sourceRatio = sourceW / sourceH;
    const targetRatio = leapFrameWidth / leapFrameHeight;
    let drawW = leapFrameWidth;
    let drawH = leapFrameHeight;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > targetRatio) {
      drawH = leapFrameWidth / sourceRatio;
      drawY = (leapFrameHeight - drawH) / 2;
    } else if (sourceRatio < targetRatio) {
      drawW = leapFrameHeight * sourceRatio;
      drawX = (leapFrameWidth - drawW) / 2;
    }
    leapFrameContext.clearRect(0, 0, leapFrameWidth, leapFrameHeight);
    leapFrameContext.drawImage(sourceVideo, drawX, drawY, drawW, drawH);
    const frame = leapFrameContext.getImageData(0, 0, leapFrameWidth, leapFrameHeight);
    const pixels = frame.data;
    const isBackgroundPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.48 && red > blue * 1.38 && red > 76;
      const brightHighlight = red > 166 && green > 62 && blue > 56;
      const blackInk = average < 34 && darkest < 24;
      const greenScreen = green > 64 && green > red * 1.28 && green > blue * 1.12 && green - red > 28;
      const lowSaturation = brightest - darkest < 116;
      const mutedWarmGray = red > green && red > blue && red - green < 74 && red - blue < 90;
      const paleBackdrop = average > 180 && brightest - darkest < 82;
      return greenScreen || (!vividColtRed && !brightHighlight && !blackInk && average > 34 && (lowSaturation || mutedWarmGray || paleBackdrop));
    };
    const transparent = new Uint8Array(leapFrameWidth * leapFrameHeight);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= leapFrameWidth || y < 0 || y >= leapFrameHeight) return;
      const pixelIndex = y * leapFrameWidth + x;
      if (transparent[pixelIndex] || !isBackgroundPixel(pixelIndex)) return;
      transparent[pixelIndex] = 1;
      queue.push(pixelIndex);
    };
    for (let x = 0; x < leapFrameWidth; x += 1) {
      addPixel(x, 0);
      addPixel(x, leapFrameHeight - 1);
    }
    for (let y = 0; y < leapFrameHeight; y += 1) {
      addPixel(0, y);
      addPixel(leapFrameWidth - 1, y);
    }
    while (queue.length) {
      const pixelIndex = queue.pop();
      const x = pixelIndex % leapFrameWidth;
      const y = Math.floor(pixelIndex / leapFrameWidth);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let pixelIndex = 0; pixelIndex < transparent.length; pixelIndex += 1) {
      if (!transparent[pixelIndex]) continue;
      pixels[pixelIndex * 4 + 3] = 0;
    }
    const edgeBackgroundPixel = pixelIndex => {
      if (pixels[pixelIndex * 4 + 3] < 16) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.52 && red > blue * 1.42 && red > 80;
      const brightHighlight = red > 166 && green > 62 && blue > 56;
      const blackInk = average < 31 && darkest < 22;
      const greenScreen = green > 58 && green > red * 1.22 && green > blue * 1.08 && green - red > 22;
      return greenScreen || (!vividColtRed && !brightHighlight && !blackInk && average > 44 && brightest - darkest < 104);
    };
    for (let pass = 0; pass < 2; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < leapFrameWidth * leapFrameHeight; pixelIndex += 1) {
        if (!edgeBackgroundPixel(pixelIndex)) continue;
        const x = pixelIndex % leapFrameWidth;
        const y = Math.floor(pixelIndex / leapFrameWidth);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= leapFrameWidth || nextY < 0 || nextY >= leapFrameHeight) {
              touchesTransparent = true;
              break;
            }
            if (pixels[(nextY * leapFrameWidth + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    const detachedBackdropPixel = pixelIndex => {
      if (pixels[pixelIndex * 4 + 3] < 16) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.42 && red > blue * 1.32 && red > 74;
      const brightHighlight = red > 166 && green > 62 && blue > 56;
      const blackInk = average < 31 && darkest < 22;
      const greenScreen = green > 54 && green > red * 1.18 && green > blue * 1.06 && green - red > 17;
      const paleGray = average > 108 && brightest - darkest < 98;
      const mutedWarmGray = red >= green - 8 && red >= blue - 8 && red - green < 72 && red - blue < 92 && average > 78;
      return greenScreen || (!vividColtRed && !brightHighlight && !blackInk && (paleGray || mutedWarmGray));
    };
    const seenDetached = new Uint8Array(leapFrameWidth * leapFrameHeight);
    for (let pixelIndex = 0; pixelIndex < seenDetached.length; pixelIndex += 1) {
      if (seenDetached[pixelIndex] || !detachedBackdropPixel(pixelIndex)) continue;
      const queue = [pixelIndex];
      const component = [];
      seenDetached[pixelIndex] = 1;
      while (queue.length) {
        const current = queue.pop();
        component.push(current);
        const x = current % leapFrameWidth;
        const y = Math.floor(current / leapFrameWidth);
        [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([nextX, nextY]) => {
          if (nextX < 0 || nextX >= leapFrameWidth || nextY < 0 || nextY >= leapFrameHeight) return;
          const next = nextY * leapFrameWidth + nextX;
          if (seenDetached[next] || !detachedBackdropPixel(next)) return;
          seenDetached[next] = 1;
          queue.push(next);
        });
      }
      if (component.length > 0 && component.length < 3600) {
        component.forEach(index => {
          pixels[index * 4 + 3] = 0;
        });
      }
    }
    const seenVisible = new Uint8Array(leapFrameWidth * leapFrameHeight);
    const isVisiblePixel = pixelIndex => pixels[pixelIndex * 4 + 3] >= 16;
    const isColtColorPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const average = (red + green + blue) / 3;
      const vividColtRed = red > green * 1.36 && red > blue * 1.26 && red > 70;
      const redHighlight = red > 150 && green > 48 && blue > 44 && red > green * 1.18;
      const blackOutline = average < 42 && red >= green - 12 && red >= blue - 12;
      return vividColtRed || redHighlight || blackOutline;
    };
    for (let pixelIndex = 0; pixelIndex < seenVisible.length; pixelIndex += 1) {
      if (seenVisible[pixelIndex] || !isVisiblePixel(pixelIndex)) continue;
      const queue = [pixelIndex];
      const component = [];
      let coltColorCount = 0;
      seenVisible[pixelIndex] = 1;
      while (queue.length) {
        const current = queue.pop();
        component.push(current);
        if (isColtColorPixel(current)) coltColorCount += 1;
        const x = current % leapFrameWidth;
        const y = Math.floor(current / leapFrameWidth);
        [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([nextX, nextY]) => {
          if (nextX < 0 || nextX >= leapFrameWidth || nextY < 0 || nextY >= leapFrameHeight) return;
          const next = nextY * leapFrameWidth + nextX;
          if (seenVisible[next] || !isVisiblePixel(next)) return;
          seenVisible[next] = 1;
          queue.push(next);
        });
      }
      if (coltColorCount < 10) {
        component.forEach(index => {
          pixels[index * 4 + 3] = 0;
        });
      }
    }
    cleanColtBackdropHalo(pixels, leapFrameWidth, leapFrameHeight);
    cleanIdleGreenScreenSpill(pixels, leapFrameWidth, leapFrameHeight, true);
    leapFrameContext.putImageData(frame, 0, 0);
    let minX = leapFrameWidth;
    let minY = leapFrameHeight;
    let maxX = 0;
    let maxY = 0;
    for (let pixelIndex = 0; pixelIndex < pixels.length; pixelIndex += 4) {
      if (pixels[pixelIndex + 3] < 16) continue;
      const point = pixelIndex / 4;
      const x = point % leapFrameWidth;
      const y = Math.floor(point / leapFrameWidth);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    if (maxX > minX && maxY > minY) {
      const leftPadding = 12;
      const rightPadding = 18;
      const verticalPadding = 8;
      const nextCrop = {
        x: Math.max(0, minX - leftPadding),
        y: Math.max(0, minY - verticalPadding),
        w: Math.min(leapFrameWidth - 1, maxX + rightPadding) - Math.max(0, minX - leftPadding) + 1,
        h: Math.min(leapFrameHeight - 1, maxY + verticalPadding) - Math.max(0, minY - verticalPadding) + 1
      };
      if (!frameState.crop) {
        frameState.crop = nextCrop;
      } else {
        const cropX = Math.min(frameState.crop.x, nextCrop.x);
        const cropY = Math.min(frameState.crop.y, nextCrop.y);
        const cropMaxX = Math.max(frameState.crop.x + frameState.crop.w - 1, nextCrop.x + nextCrop.w - 1);
        const cropMaxY = Math.max(frameState.crop.y + frameState.crop.h - 1, nextCrop.y + nextCrop.h - 1);
        frameState.crop = {
          x: cropX,
          y: cropY,
          w: cropMaxX - cropX + 1,
          h: cropMaxY - cropY + 1
        };
      }
    }
    if (frameState.crop && leapCropContext) {
      const cropW = frameState.crop.w;
      const cropH = frameState.crop.h;
      leapCropCanvas.width = cropW;
      leapCropCanvas.height = cropH;
      leapCropContext.clearRect(0, 0, cropW, cropH);
      leapCropContext.putImageData(leapFrameContext.getImageData(frameState.crop.x, frameState.crop.y, cropW, cropH), 0, 0);
      const cropRatio = cropW / cropH;
      const frameRatio = leapFrameWidth / leapFrameHeight;
      let fitW = leapFrameWidth;
      let fitH = leapFrameHeight;
      let fitX = 0;
      let fitY = 0;
      if (cropRatio > frameRatio) {
        fitH = leapFrameWidth / cropRatio;
        fitY = leapFrameHeight - fitH;
      } else {
        fitW = leapFrameHeight * cropRatio;
        fitX = (leapFrameWidth - fitW) / 2;
      }
      leapFrameContext.clearRect(0, 0, leapFrameWidth, leapFrameHeight);
      leapFrameContext.drawImage(leapCropCanvas, fitX, fitY, fitW, fitH);
    }
    frameState.stamp = frameStamp;
    coltMotionActiveFrameState = frameStateKey;
    return leapFrameCanvas;
  };

  const getTransparentColtCelebrationFrame = () => getTransparentLeapFrame(coltCelebrationVideo, "celebration");

  const getTransparentMrNievesFrame = (sourceMedia, frameStateKey) => {
    const isVideoSource = typeof sourceMedia.readyState === "number";
    const isReady = isVideoSource ? sourceMedia.readyState >= 2 : sourceMedia.complete && sourceMedia.naturalWidth;
    if (!isReady || !mrNievesFrameContext || !mrNievesCropContext) return null;
    const frameState = mrNievesFrameStates[frameStateKey] || mrNievesFrameStates.idle0;
    const frameStamp = isVideoSource ? getDecodedVideoFrameStamp(sourceMedia) : 0;
    if (frameStamp === frameState.stamp && mrNievesActiveFrameState === frameStateKey) return mrNievesFrameCanvas;
    const sourceW = sourceMedia.videoWidth || sourceMedia.naturalWidth || mrNievesFrameWidth;
    const sourceH = sourceMedia.videoHeight || sourceMedia.naturalHeight || mrNievesFrameHeight;
    const sourceRatio = sourceW / sourceH;
    const targetRatio = mrNievesFrameWidth / mrNievesFrameHeight;
    let drawW = mrNievesFrameWidth;
    let drawH = mrNievesFrameHeight;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > targetRatio) {
      drawH = mrNievesFrameWidth / sourceRatio;
      drawY = (mrNievesFrameHeight - drawH) / 2;
    } else if (sourceRatio < targetRatio) {
      drawW = mrNievesFrameHeight * sourceRatio;
      drawX = (mrNievesFrameWidth - drawW) / 2;
    }
    mrNievesFrameContext.clearRect(0, 0, mrNievesFrameWidth, mrNievesFrameHeight);
    mrNievesFrameContext.drawImage(sourceMedia, drawX, drawY, drawW, drawH);
    const frame = mrNievesFrameContext.getImageData(0, 0, mrNievesFrameWidth, mrNievesFrameHeight);
    const pixels = frame.data;
    const getPixel = index => {
      const offset = index * 4;
      return { red: pixels[offset], green: pixels[offset + 1], blue: pixels[offset + 2], alpha: pixels[offset + 3] };
    };
    const colorDistance = (a, b) => {
      const red = a.red - b.red;
      const green = a.green - b.green;
      const blue = a.blue - b.blue;
      return Math.sqrt(red * red + green * green + blue * blue);
    };
    const sampleArea = (startX, startY, size) => {
      const color = { red: 0, green: 0, blue: 0 };
      let count = 0;
      for (let y = startY; y < Math.min(mrNievesFrameHeight, startY + size); y += 1) {
        for (let x = startX; x < Math.min(mrNievesFrameWidth, startX + size); x += 1) {
          const pixel = getPixel(y * mrNievesFrameWidth + x);
          if (pixel.alpha < 16) continue;
          color.red += pixel.red;
          color.green += pixel.green;
          color.blue += pixel.blue;
          count += 1;
        }
      }
      return count ? { red: color.red / count, green: color.green / count, blue: color.blue / count } : { red: 0, green: 255, blue: 0 };
    };
    const cornerSize = 12;
    const backgroundSamples = [
      sampleArea(0, 0, cornerSize),
      sampleArea(mrNievesFrameWidth - cornerSize, 0, cornerSize),
      sampleArea(0, mrNievesFrameHeight - cornerSize, cornerSize),
      sampleArea(mrNievesFrameWidth - cornerSize, mrNievesFrameHeight - cornerSize, cornerSize)
    ];
    const isGreenScreen = pixel => pixel.green > 90 && pixel.green > pixel.red * 1.28 && pixel.green > pixel.blue * 1.28;
    const isBackgroundPixel = index => {
      const pixel = getPixel(index);
      if (pixel.alpha < 16 || isGreenScreen(pixel)) return true;
      const closestSample = Math.min(...backgroundSamples.map(sample => colorDistance(pixel, sample)));
      const brightest = Math.max(pixel.red, pixel.green, pixel.blue);
      const darkest = Math.min(pixel.red, pixel.green, pixel.blue);
      const chroma = brightest - darkest;
      return closestSample < 58 || (closestSample < 86 && chroma < 48);
    };
    const transparent = new Uint8Array(mrNievesFrameWidth * mrNievesFrameHeight);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= mrNievesFrameWidth || y < 0 || y >= mrNievesFrameHeight) return;
      const index = y * mrNievesFrameWidth + x;
      if (transparent[index] || !isBackgroundPixel(index)) return;
      transparent[index] = 1;
      queue.push(index);
    };
    for (let x = 0; x < mrNievesFrameWidth; x += 1) {
      addPixel(x, 0);
      addPixel(x, mrNievesFrameHeight - 1);
    }
    for (let y = 0; y < mrNievesFrameHeight; y += 1) {
      addPixel(0, y);
      addPixel(mrNievesFrameWidth - 1, y);
    }
    while (queue.length) {
      const index = queue.pop();
      const x = index % mrNievesFrameWidth;
      const y = Math.floor(index / mrNievesFrameWidth);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let index = 0; index < transparent.length; index += 1) {
      if (transparent[index] || isGreenScreen(getPixel(index))) pixels[index * 4 + 3] = 0;
    }
    for (let pass = 0; pass < 2; pass += 1) {
      const soften = [];
      for (let index = 0; index < mrNievesFrameWidth * mrNievesFrameHeight; index += 1) {
        const alphaIndex = index * 4 + 3;
        if (pixels[alphaIndex] < 16 || !isBackgroundPixel(index)) continue;
        const x = index % mrNievesFrameWidth;
        const y = Math.floor(index / mrNievesFrameWidth);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= mrNievesFrameWidth || nextY < 0 || nextY >= mrNievesFrameHeight) continue;
            if (pixels[(nextY * mrNievesFrameWidth + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) soften.push(index);
      }
      soften.forEach(index => {
        pixels[index * 4 + 3] = Math.max(0, pixels[index * 4 + 3] - 120);
      });
    }
    if (frameStateKey.startsWith("idle")) {
      cleanIdleGreenScreenSpill(pixels, mrNievesFrameWidth, mrNievesFrameHeight);
    }
    mrNievesFrameContext.putImageData(frame, 0, 0);
    let minX = mrNievesFrameWidth;
    let minY = mrNievesFrameHeight;
    let maxX = 0;
    let maxY = 0;
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset + 3] < 18) continue;
      const index = offset / 4;
      const x = index % mrNievesFrameWidth;
      const y = Math.floor(index / mrNievesFrameWidth);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    if (maxX > minX && maxY > minY) {
      const padding = 5;
      const nextCrop = {
        minX: Math.max(0, minX - padding),
        minY: Math.max(0, minY - padding),
        maxX: Math.min(mrNievesFrameWidth - 1, maxX + padding),
        maxY: Math.min(mrNievesFrameHeight - 1, maxY + padding)
      };
      if (frameState.crop) {
        frameState.crop.minX = Math.min(frameState.crop.minX, nextCrop.minX);
        frameState.crop.minY = Math.min(frameState.crop.minY, nextCrop.minY);
        frameState.crop.maxX = Math.max(frameState.crop.maxX, nextCrop.maxX);
        frameState.crop.maxY = Math.max(frameState.crop.maxY, nextCrop.maxY);
      } else {
        frameState.crop = { ...nextCrop };
      }
      const cropW = frameState.crop.maxX - frameState.crop.minX + 1;
      const cropH = frameState.crop.maxY - frameState.crop.minY + 1;
      mrNievesCropCanvas.width = cropW;
      mrNievesCropCanvas.height = cropH;
      mrNievesCropContext.clearRect(0, 0, cropW, cropH);
      mrNievesCropContext.drawImage(mrNievesFrameCanvas, frameState.crop.minX, frameState.crop.minY, cropW, cropH, 0, 0, cropW, cropH);
      const fitScale = Math.min(mrNievesFrameWidth / cropW, mrNievesFrameHeight / cropH);
      const fitW = cropW * fitScale;
      const fitH = cropH * fitScale;
      const fitX = (mrNievesFrameWidth - fitW) / 2;
      const fitY = mrNievesFrameHeight - fitH;
      mrNievesFrameContext.clearRect(0, 0, mrNievesFrameWidth, mrNievesFrameHeight);
      mrNievesFrameContext.drawImage(mrNievesCropCanvas, fitX, fitY, fitW, fitH);
    }
    frameState.stamp = frameStamp;
    mrNievesActiveFrameState = frameStateKey;
    return mrNievesFrameCanvas;
  };
  const getLastTransparentMrNievesFrame = () => (
    mrNievesActiveFrameState ? mrNievesFrameCanvas : null
  );
  const getTransparentMrNievesIdleFrame = () => (
    getTransparentMrNievesFrame(getMrNievesIdleVideo(), `idle${mrNievesIdleIndex}`) ||
    getLastTransparentMrNievesFrame()
  );
  const getTransparentMrNievesRunFrame = () => getTransparentMrNievesFrame(mrNievesRunVideo, "run");
  const getTransparentMrNievesJumpFrame = () => getTransparentMrNievesFrame(mrNievesJumpImage, "jump");
  const getTransparentMrNievesInAirFrame = () => getTransparentMrNievesFrame(getMrNievesInAirVideo(), `inAir${mrNievesInAirIndex}`);
  const getTransparentMrNievesCelebrationFrame = () => getTransparentMrNievesFrame(getMrNievesCelebrationVideo(), `celebration${mrNievesCelebrationIndex}`);
  const getTransparentMrNievesDeathFrame = () => (
    getTransparentMrNievesFrame(getMrNievesDeathVideo(), `death${Math.max(0, mrNievesDeathIndex)}`)
  );
  const getTransparentDeathFrame = () => {
    if (deathVideo.readyState < 2 || !deathFrameContext) return null;
    const frameStamp = getDecodedVideoFrameStamp(deathVideo);
    if (frameStamp === deathFrameStamp) return deathFrameCanvas;
    const sourceW = deathVideo.videoWidth || deathFrameWidth;
    const sourceH = deathVideo.videoHeight || deathFrameHeight;
    const sourceRatio = sourceW / sourceH;
    const targetRatio = deathFrameWidth / deathFrameHeight;
    let drawW = deathFrameWidth;
    let drawH = deathFrameHeight;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > targetRatio) {
      drawH = deathFrameWidth / sourceRatio;
      drawY = (deathFrameHeight - drawH) / 2;
    } else if (sourceRatio < targetRatio) {
      drawW = deathFrameHeight * sourceRatio;
      drawX = (deathFrameWidth - drawW) / 2;
    }
    deathFrameContext.clearRect(0, 0, deathFrameWidth, deathFrameHeight);
    deathFrameContext.drawImage(deathVideo, drawX, drawY, drawW, drawH);
    const frame = deathFrameContext.getImageData(0, 0, deathFrameWidth, deathFrameHeight);
    const pixels = frame.data;
    const isColtPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const chroma = brightest - darkest;
      const vividColtRed = red > green * 1.48 && red > blue * 1.38 && red > 76;
      const redHighlight = red > 156 && green > 42 && blue > 34 && red > green * 1.26 && red > blue * 1.24;
      const blackOutline = average < 42 && darkest < 32 && chroma > 22 && red > green * 0.98 && red > blue * 0.98;
      const warmDarkBody = average > 36 && average < 102 && chroma > 42 && red > 68 && red - green > 17 && red - blue > 24 && red > green * 1.18 && red > blue * 1.16;
      const paleHighlight = red > 152 && green > 74 && blue > 58 && red > blue * 1.12 && chroma > 48;
      return vividColtRed || redHighlight || blackOutline || warmDarkBody || paleHighlight;
    };
    const isRedColtAnchor = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      return (red > green * 1.42 && red > blue * 1.32 && red > 72) || (red > 150 && green > 42 && red > blue * 1.2);
    };
    const isBackgroundPixel = pixelIndex => {
      if (isColtPixel(pixelIndex)) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const chroma = brightest - darkest;
      const darkFlatBackdrop = average < 58 && chroma < 42;
      const lowSaturation = chroma < 104;
      const mutedWarmGray = red >= green - 18 && red >= blue - 18 && red - green < 78 && red - blue < 92;
      const brownBackdrop = average > 30 && average < 132 && red > green - 4 && green >= blue - 10 && red - green < 54 && red - blue < 74;
      return average > 20 && (darkFlatBackdrop || lowSaturation || mutedWarmGray || brownBackdrop);
    };
    const isDeathMattePixel = pixelIndex => {
      if (isColtPixel(pixelIndex)) return false;
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const chroma = brightest - darkest;
      const muted = chroma < 88 || (red - green < 58 && red - blue < 78);
      const brown = red > green - 2 && green >= blue - 12 && red - green < 52 && red - blue < 72;
      return average > 18 && average < 150 && (muted || brown);
    };
    const transparent = new Uint8Array(deathFrameWidth * deathFrameHeight);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= deathFrameWidth || y < 0 || y >= deathFrameHeight) return;
      const pixelIndex = y * deathFrameWidth + x;
      if (transparent[pixelIndex] || !isBackgroundPixel(pixelIndex)) return;
      transparent[pixelIndex] = 1;
      queue.push(pixelIndex);
    };
    for (let x = 0; x < deathFrameWidth; x += 1) {
      addPixel(x, 0);
      addPixel(x, deathFrameHeight - 1);
    }
    for (let y = 0; y < deathFrameHeight; y += 1) {
      addPixel(0, y);
      addPixel(deathFrameWidth - 1, y);
    }
    while (queue.length) {
      const pixelIndex = queue.pop();
      const x = pixelIndex % deathFrameWidth;
      const y = Math.floor(pixelIndex / deathFrameWidth);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let pixelIndex = 0; pixelIndex < transparent.length; pixelIndex += 1) {
      if (!transparent[pixelIndex]) continue;
      pixels[pixelIndex * 4 + 3] = 0;
    }
    for (let pass = 0; pass < 5; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < deathFrameWidth * deathFrameHeight; pixelIndex += 1) {
        if (pixels[pixelIndex * 4 + 3] < 16 || !isBackgroundPixel(pixelIndex)) continue;
        const x = pixelIndex % deathFrameWidth;
        const y = Math.floor(pixelIndex / deathFrameWidth);
        let touchesTransparent = false;
        for (let dy = -1; dy <= 1 && !touchesTransparent; dy += 1) {
          for (let dx = -1; dx <= 1; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= deathFrameWidth || nextY < 0 || nextY >= deathFrameHeight) {
              touchesTransparent = true;
              break;
            }
            if (pixels[(nextY * deathFrameWidth + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    for (let pass = 0; pass < 3; pass += 1) {
      const toClear = [];
      for (let pixelIndex = 0; pixelIndex < deathFrameWidth * deathFrameHeight; pixelIndex += 1) {
        if (pixels[pixelIndex * 4 + 3] < 16 || !isDeathMattePixel(pixelIndex)) continue;
        const x = pixelIndex % deathFrameWidth;
        const y = Math.floor(pixelIndex / deathFrameWidth);
        let touchesTransparent = false;
        for (let dy = -2; dy <= 2 && !touchesTransparent; dy += 1) {
          for (let dx = -2; dx <= 2; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= deathFrameWidth || nextY < 0 || nextY >= deathFrameHeight) {
              touchesTransparent = true;
              break;
            }
            if (pixels[(nextY * deathFrameWidth + nextX) * 4 + 3] < 16) {
              touchesTransparent = true;
              break;
            }
          }
        }
        if (touchesTransparent) toClear.push(pixelIndex);
      }
      toClear.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    const seen = new Uint8Array(deathFrameWidth * deathFrameHeight);
    const isVisiblePixel = pixelIndex => pixels[pixelIndex * 4 + 3] >= 16;
    for (let pixelIndex = 0; pixelIndex < seen.length; pixelIndex += 1) {
      if (seen[pixelIndex] || !isVisiblePixel(pixelIndex)) continue;
      const component = [];
      let coltPixels = 0;
      let redAnchors = 0;
      const queue = [pixelIndex];
      seen[pixelIndex] = 1;
      while (queue.length) {
        const current = queue.pop();
        component.push(current);
        if (isColtPixel(current)) coltPixels += 1;
        if (isRedColtAnchor(current)) redAnchors += 1;
        const x = current % deathFrameWidth;
        const y = Math.floor(current / deathFrameWidth);
        [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(([nextX, nextY]) => {
          if (nextX < 0 || nextX >= deathFrameWidth || nextY < 0 || nextY >= deathFrameHeight) return;
          const next = nextY * deathFrameWidth + nextX;
          if (seen[next] || !isVisiblePixel(next)) return;
          seen[next] = 1;
          queue.push(next);
        });
      }
      if (component.length >= 40 && coltPixels >= Math.max(14, component.length * 0.24) && redAnchors >= Math.max(4, component.length * 0.035)) continue;
      component.forEach(index => {
        pixels[index * 4 + 3] = 0;
      });
    }
    cleanColtBackdropHalo(pixels, deathFrameWidth, deathFrameHeight);
    deathFrameContext.putImageData(frame, 0, 0);
    let minX = deathFrameWidth;
    let minY = deathFrameHeight;
    let maxX = 0;
    let maxY = 0;
    for (let pixelIndex = 0; pixelIndex < pixels.length; pixelIndex += 4) {
      if (pixels[pixelIndex + 3] < 16) continue;
      const point = pixelIndex / 4;
      const x = point % deathFrameWidth;
      const y = Math.floor(point / deathFrameWidth);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    if (maxX > minX && maxY > minY) {
      const padding = 4;
      const nextCrop = {
        x: Math.max(0, minX - padding),
        y: Math.max(0, minY - padding),
        w: Math.min(deathFrameWidth - 1, maxX + padding) - Math.max(0, minX - padding) + 1,
        h: Math.min(deathFrameHeight - 1, maxY + padding) - Math.max(0, minY - padding) + 1
      };
      if (!deathStableCrop) {
        deathStableCrop = nextCrop;
      } else {
        const cropX = Math.min(deathStableCrop.x, nextCrop.x);
        const cropY = Math.min(deathStableCrop.y, nextCrop.y);
        const cropMaxX = Math.max(deathStableCrop.x + deathStableCrop.w - 1, nextCrop.x + nextCrop.w - 1);
        const cropMaxY = Math.max(deathStableCrop.y + deathStableCrop.h - 1, nextCrop.y + nextCrop.h - 1);
        deathStableCrop = {
          x: cropX,
          y: cropY,
          w: cropMaxX - cropX + 1,
          h: cropMaxY - cropY + 1
        };
      }
    }
    if (deathStableCrop && deathCropContext) {
      const cropW = deathStableCrop.w;
      const cropH = deathStableCrop.h;
      deathCropCanvas.width = cropW;
      deathCropCanvas.height = cropH;
      deathCropContext.clearRect(0, 0, cropW, cropH);
      deathCropContext.putImageData(deathFrameContext.getImageData(deathStableCrop.x, deathStableCrop.y, cropW, cropH), 0, 0);
      const cropRatio = cropW / cropH;
      const frameRatio = deathFrameWidth / deathFrameHeight;
      let fitW = deathFrameWidth;
      let fitH = deathFrameHeight;
      let fitX = 0;
      let fitY = 0;
      if (cropRatio > frameRatio) {
        fitH = deathFrameWidth / cropRatio;
        fitY = deathFrameHeight - fitH;
      } else {
        fitW = deathFrameHeight * cropRatio;
        fitX = (deathFrameWidth - fitW) / 2;
      }
      deathFrameContext.clearRect(0, 0, deathFrameWidth, deathFrameHeight);
      deathFrameContext.drawImage(deathCropCanvas, fitX, fitY, fitW, fitH);
    }
    deathFrameStamp = frameStamp;
    return deathFrameCanvas;
  };

  const getTransparentLavaRockVideoFrame = (index = 0) => {
    const video = getLavaRockVideoSpecial(index);
    if (!video || video.readyState < 2 || !lavaRockVideoFrameContext) return null;
    const frameStamp = getDecodedVideoFrameStamp(video);
    if (frameStamp === lavaRockVideoFrameStamp && lavaRockVideoFrameSource === index) return lavaRockVideoFrameCanvas;
    const sourceW = video.videoWidth || lavaRockVideoFrameSize;
    const sourceH = video.videoHeight || lavaRockVideoFrameSize;
    const sourceRatio = sourceW / sourceH;
    let drawW = lavaRockVideoFrameSize;
    let drawH = lavaRockVideoFrameSize;
    let drawX = 0;
    let drawY = 0;
    if (sourceRatio > 1) {
      drawH = lavaRockVideoFrameSize / sourceRatio;
      drawY = (lavaRockVideoFrameSize - drawH) / 2;
    } else if (sourceRatio < 1) {
      drawW = lavaRockVideoFrameSize * sourceRatio;
      drawX = (lavaRockVideoFrameSize - drawW) / 2;
    }
    let frame;
    try {
      lavaRockVideoFrameContext.clearRect(0, 0, lavaRockVideoFrameSize, lavaRockVideoFrameSize);
      lavaRockVideoFrameContext.drawImage(video, drawX, drawY, drawW, drawH);
      frame = lavaRockVideoFrameContext.getImageData(0, 0, lavaRockVideoFrameSize, lavaRockVideoFrameSize);
    } catch {
      return null;
    }
    const pixels = frame.data;
    const isBackdropPixel = pixelIndex => {
      const offset = pixelIndex * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightest = Math.max(red, green, blue);
      const darkest = Math.min(red, green, blue);
      const average = (red + green + blue) / 3;
      const chroma = brightest - darkest;
      return (average > 225 && chroma < 74) || (average > 205 && chroma < 46);
    };
    const transparent = new Uint8Array(lavaRockVideoFrameSize * lavaRockVideoFrameSize);
    const queue = [];
    const addPixel = (x, y) => {
      if (x < 0 || x >= lavaRockVideoFrameSize || y < 0 || y >= lavaRockVideoFrameSize) return;
      const pixelIndex = y * lavaRockVideoFrameSize + x;
      if (transparent[pixelIndex] || !isBackdropPixel(pixelIndex)) return;
      transparent[pixelIndex] = 1;
      queue.push(pixelIndex);
    };
    for (let i = 0; i < lavaRockVideoFrameSize; i += 1) {
      addPixel(i, 0);
      addPixel(i, lavaRockVideoFrameSize - 1);
      addPixel(0, i);
      addPixel(lavaRockVideoFrameSize - 1, i);
    }
    while (queue.length) {
      const pixelIndex = queue.pop();
      const x = pixelIndex % lavaRockVideoFrameSize;
      const y = Math.floor(pixelIndex / lavaRockVideoFrameSize);
      addPixel(x - 1, y);
      addPixel(x + 1, y);
      addPixel(x, y - 1);
      addPixel(x, y + 1);
    }
    for (let pixelIndex = 0; pixelIndex < transparent.length; pixelIndex += 1) {
      if (transparent[pixelIndex]) pixels[pixelIndex * 4 + 3] = 0;
    }
    for (let pass = 0; pass < 3; pass += 1) {
      const toFade = [];
      for (let pixelIndex = 0; pixelIndex < lavaRockVideoFrameSize * lavaRockVideoFrameSize; pixelIndex += 1) {
        const alphaIndex = pixelIndex * 4 + 3;
        if (pixels[alphaIndex] < 16 || !isBackdropPixel(pixelIndex)) continue;
        const x = pixelIndex % lavaRockVideoFrameSize;
        const y = Math.floor(pixelIndex / lavaRockVideoFrameSize);
        let transparentNeighbor = false;
        for (let dy = -2; dy <= 2 && !transparentNeighbor; dy += 1) {
          for (let dx = -2; dx <= 2; dx += 1) {
            if (!dx && !dy) continue;
            const nextX = x + dx;
            const nextY = y + dy;
            if (nextX < 0 || nextX >= lavaRockVideoFrameSize || nextY < 0 || nextY >= lavaRockVideoFrameSize) {
              transparentNeighbor = true;
              break;
            }
            if (pixels[(nextY * lavaRockVideoFrameSize + nextX) * 4 + 3] < 16) {
              transparentNeighbor = true;
              break;
            }
          }
        }
        if (transparentNeighbor) toFade.push(pixelIndex);
      }
      toFade.forEach(pixelIndex => {
        pixels[pixelIndex * 4 + 3] = Math.max(0, pixels[pixelIndex * 4 + 3] - 96);
      });
    }
    const tailTopFeather = lavaRockVideoFrameSize * (index === 1 ? 0.32 : 0.2);
    const tailRightFeather = lavaRockVideoFrameSize * (index === 1 ? 0.3 : 0.16);
    const tailCornerFeather = lavaRockVideoFrameSize * (index === 1 ? 0.5 : 0.32);
    for (let pixelIndex = 0; pixelIndex < lavaRockVideoFrameSize * lavaRockVideoFrameSize; pixelIndex += 1) {
      const alphaIndex = pixelIndex * 4 + 3;
      if (pixels[alphaIndex] < 16) continue;
      const x = pixelIndex % lavaRockVideoFrameSize;
      const y = Math.floor(pixelIndex / lavaRockVideoFrameSize);
      const isSecondSpecialTrail = index === 1 && x > lavaRockVideoFrameSize * 0.54 && y < lavaRockVideoFrameSize * 0.58;
      if (index === 1 && !isSecondSpecialTrail) continue;
      const topFade = Math.max(0, Math.min(1, y / tailTopFeather));
      const rightFade = Math.max(0, Math.min(1, (lavaRockVideoFrameSize - 1 - x) / tailRightFeather));
      const topRightDistance = Math.hypot(lavaRockVideoFrameSize - 1 - x, y);
      const cornerFade = Math.max(0, Math.min(1, topRightDistance / tailCornerFeather));
      const edgeFade = Math.min(topFade, rightFade, cornerFade);
      if (edgeFade < 1) pixels[alphaIndex] = Math.round(pixels[alphaIndex] * edgeFade);
    }
    lavaRockVideoFrameContext.putImageData(frame, 0, 0);
    if (lavaRockVideoCropContext) {
      let minX = lavaRockVideoFrameSize;
      let minY = lavaRockVideoFrameSize;
      let maxX = 0;
      let maxY = 0;
      for (let pixelIndex = 0; pixelIndex < lavaRockVideoFrameSize * lavaRockVideoFrameSize; pixelIndex += 1) {
        if (pixels[pixelIndex * 4 + 3] < 18) continue;
        const x = pixelIndex % lavaRockVideoFrameSize;
        const y = Math.floor(pixelIndex / lavaRockVideoFrameSize);
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
      if (maxX > minX && maxY > minY) {
        const padding = 5;
        const cropX = Math.max(0, minX - padding);
        const cropY = Math.max(0, minY - padding);
        const cropMaxX = Math.min(lavaRockVideoFrameSize - 1, maxX + padding);
        const cropMaxY = Math.min(lavaRockVideoFrameSize - 1, maxY + padding);
        const cropW = cropMaxX - cropX + 1;
        const cropH = cropMaxY - cropY + 1;
        lavaRockVideoCropCanvas.width = cropW;
        lavaRockVideoCropCanvas.height = cropH;
        lavaRockVideoCropContext.clearRect(0, 0, cropW, cropH);
        lavaRockVideoCropContext.putImageData(lavaRockVideoFrameContext.getImageData(cropX, cropY, cropW, cropH), 0, 0);
        const fitScale = Math.min(lavaRockVideoFrameSize / cropW, lavaRockVideoFrameSize / cropH);
        const fitW = cropW * fitScale;
        const fitH = cropH * fitScale;
        const fitX = (lavaRockVideoFrameSize - fitW) / 2;
        const fitY = (lavaRockVideoFrameSize - fitH) / 2;
        lavaRockVideoFrameContext.clearRect(0, 0, lavaRockVideoFrameSize, lavaRockVideoFrameSize);
        lavaRockVideoFrameContext.drawImage(lavaRockVideoCropCanvas, fitX, fitY, fitW, fitH);
      }
    }
    lavaRockVideoFrameStamp = frameStamp;
    lavaRockVideoFrameSource = index;
    return lavaRockVideoFrameCanvas;
  };

  const seededRandom = seed => {
    let value = seed % 2147483647;
    if (value <= 0) value += 2147483646;
    return () => {
      value = value * 16807 % 2147483647;
      return (value - 1) / 2147483646;
    };
  };

  const shuffleBackgroundDeck = () => {
    backgroundDeck = backgroundSprites.map((_, index) => index);
    for (let index = backgroundDeck.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [backgroundDeck[index], backgroundDeck[swapIndex]] = [backgroundDeck[swapIndex], backgroundDeck[index]];
    }
    if (backgroundDeck.length > 1 && backgroundDeck[0] === lastBackgroundIndex) {
      [backgroundDeck[0], backgroundDeck[1]] = [backgroundDeck[1], backgroundDeck[0]];
    }
  };

  const chooseLevelBackground = () => {
    if (!backgroundDeck.length) shuffleBackgroundDeck();
    currentBackgroundIndex = backgroundDeck.shift();
    lastBackgroundIndex = currentBackgroundIndex;
  };

  const shuffleStartingPlatformDeck = () => {
    startingPlatformDeck = platformSprites
      .map((_, index) => index)
      .filter(index => index !== smallPlatformSpriteIndex && !challengePlatformSpriteIndexSet.has(index) && !retiredPlatformSpriteIndexes.has(index));
    for (let index = startingPlatformDeck.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [startingPlatformDeck[index], startingPlatformDeck[swapIndex]] = [startingPlatformDeck[swapIndex], startingPlatformDeck[index]];
    }
    if (startingPlatformDeck.length > 1 && startingPlatformDeck[0] === lastStartingPlatformSprite) {
      [startingPlatformDeck[0], startingPlatformDeck[1]] = [startingPlatformDeck[1], startingPlatformDeck[0]];
    }
  };

  const chooseStartingPlatformSprite = () => {
    if (!startingPlatformDeck.length) shuffleStartingPlatformDeck();
    currentStartingPlatformSprite = startingPlatformDeck.shift();
    lastStartingPlatformSprite = currentStartingPlatformSprite;
  };

  const generateLevel = () => {
    const random = seededRandom(levelSeed + level * 971);
    const mode = getDifficultySettings();
    const targetX = Math.min(2600 + level * 320, 5000);
    let lastPlatformSprite = currentStartingPlatformSprite;
    const choosePlatformSprite = (width, forceSmallPlatform = false, challengePlatformSpriteIndex = null, reservedSprites = new Set()) => {
      if (forceSmallPlatform && !reservedSprites.has(smallPlatformSpriteIndex)) {
        lastPlatformSprite = smallPlatformSpriteIndex;
        return smallPlatformSpriteIndex;
      }
      if (Number.isInteger(challengePlatformSpriteIndex) && !reservedSprites.has(challengePlatformSpriteIndex)) {
        lastPlatformSprite = challengePlatformSpriteIndex;
        return challengePlatformSpriteIndex;
      }
      const widePlatforms = [0, 2, 6, 7, 9, 11, 12, 13, 14, 15, 17, 18, 22, 23, 24, 25, dragonHeadPlatformSpriteIndex, churchPlatformSpriteIndex, bishopPlatformSpriteIndex];
      const islandPlatforms = [1, 2, 3, 4, 5, horseHeadPlatformSpriteIndex, 10, 11, 12, 14, 15, 20];
      const choices = width > 230 ? widePlatforms : islandPlatforms;
      const activeChoices = choices.filter(choice => !retiredPlatformSpriteIndexes.has(choice));
      const allRegularPlatforms = [...new Set([...widePlatforms, ...islandPlatforms])]
        .filter(choice => !retiredPlatformSpriteIndexes.has(choice));
      const unseenChoices = activeChoices.filter(choice => !reservedSprites.has(choice));
      const unseenAlternates = allRegularPlatforms.filter(choice => !reservedSprites.has(choice));
      const availableChoices = unseenChoices.length ? unseenChoices : unseenAlternates;
      const sprite = availableChoices[Math.floor(random() * availableChoices.length)];
      lastPlatformSprite = sprite;
      return sprite;
    };
    platforms = [{ x: 0, y: 430, w: 280, h: 34, sprite: currentStartingPlatformSprite }];
    coins = [];
    let x = 280;
    let y = 430;
    // Keep the playable platforms beneath background 009's spectator ledge
    // so the platform artwork cannot cover the cartoon crowd.
    const minPlatformY = currentBackgroundIndex === background009Index ? 340 : 258;
    const maxPlatformY = 438;
    const levelVerticalProgress = Math.min(1, Math.max(0, level - 1) / 7);
    const platformRepeatClearance = gameViewportWidth + 120;
    while (x < targetX) {
      const difficulty = Math.min(level, 8);
      const reservedPlatformSprites = new Set(platforms
        .filter(platform => x - (platform.x + platform.w) < platformRepeatClearance)
        .map(platform => platform.sprite));
      const challengePlatformChance = mode.challengePlatformChance;
      let challengePlatformSpriteIndex = null;
      if (!challengePlatformSpriteIndexSet.has(lastPlatformSprite) && random() < challengePlatformChance) {
        const availableChallengePlatforms = challengePlatformSpriteIndexes.filter(sprite => !reservedPlatformSprites.has(sprite));
        if (availableChallengePlatforms.length) {
          challengePlatformSpriteIndex = availableChallengePlatforms[Math.floor(random() * availableChallengePlatforms.length)];
        }
      }
      const smallPlatformChance = mode.smallPlatformChance;
      const useSmallPlatform = challengePlatformSpriteIndex === null
        && !reservedPlatformSprites.has(smallPlatformSpriteIndex)
        && random() < smallPlatformChance;
      const challengePlatformIsTall = tallChallengePlatformSpriteIndexSet.has(challengePlatformSpriteIndex);
      const challengePlatformIsWide = challengePlatformSpriteIndex === 30;
      const width = (challengePlatformSpriteIndex !== null
        ? challengePlatformIsTall
          ? 118 + random() * 32
          : challengePlatformIsWide
            ? 165 + random() * 50
            : 138 + random() * 42
        : useSmallPlatform
          ? 72 + random() * 22
          : 175 + random() * 115) * mode.platformWidthScale;
      let nextY = y;
      const variationChance = Math.min(0.98, mode.verticalVariationChance + levelVerticalProgress * 0.08);
      if (random() < variationChance) {
        const availableRise = y - minPlatformY;
        const availableDrop = maxPlatformY - y;
        const largeDropChance = Math.min(0.72, mode.largeDropChance * (0.72 + levelVerticalProgress * 0.58));
        const useLargeDrop = availableDrop >= mode.largeDropMin * 0.85 && random() < largeDropChance;
        const downBias = y < 318 ? 0.72 : y > 400 ? 0.28 : 0.54;
        let moveDown = useLargeDrop || random() < downBias;
        if (availableDrop < mode.verticalDropMin * 0.75) moveDown = false;
        if (availableRise < mode.verticalRiseMin * 0.75) moveDown = true;
        const levelStepScale = 0.78 + levelVerticalProgress * 0.22;
        if (moveDown) {
          const minimumDrop = useLargeDrop ? mode.largeDropMin : mode.verticalDropMin;
          const maximumDrop = useLargeDrop ? mode.largeDropMax : mode.verticalDropMax;
          const drop = (minimumDrop + random() * (maximumDrop - minimumDrop)) * levelStepScale;
          nextY = Math.min(maxPlatformY, y + drop);
        } else {
          const rise = (mode.verticalRiseMin + random() * (mode.verticalRiseMax - mode.verticalRiseMin)) * levelStepScale;
          nextY = Math.max(minPlatformY, y - rise);
        }
        nextY = Math.round(nextY);
      }
      const verticalDelta = nextY - y;
      const upwardDelta = Math.max(0, -verticalDelta);
      const downwardDelta = Math.max(0, verticalDelta);
      const dropSpacingBoost = downwardDelta * (0.08 + levelVerticalProgress * 0.04);
      const desiredGap = (92 + difficulty * 2 + random() * (56 + difficulty * 4)) * mode.platformGapScale + dropSpacingBoost;
      const currentMoveSpeed = moveSpeed * mode.playerSpeedMultiplier;
      const currentJumpPower = Math.abs(jumpPower * mode.jumpPowerMultiplier);
      const currentGravity = gravity * mode.gravityMultiplier;
      const jumpDiscriminant = Math.max(0, currentJumpPower * currentJumpPower + 2 * currentGravity * verticalDelta);
      const landingFrames = (currentJumpPower + Math.sqrt(jumpDiscriminant)) / currentGravity;
      const physicsGapLimit = currentMoveSpeed * landingFrames * 0.96;
      const configuredGapLimit = maxFairPlatformGap
        + mode.platformGapBonus
        - upwardDelta * upwardGapPenalty
        + downwardDelta * mode.downwardGapReward;
      const landingWidthPenalty = useSmallPlatform ? 18 : challengePlatformIsTall ? 14 : challengePlatformSpriteIndex !== null ? 8 : 0;
      const fairGapLimit = Math.max(84, Math.min(physicsGapLimit, configuredGapLimit) - landingWidthPenalty);
      const gap = Math.min(desiredGap, fairGapLimit);
      y = nextY;
      x += gap;
      platforms.push({
        x,
        y,
        w: width,
        h: 30,
        sprite: choosePlatformSprite(width, useSmallPlatform, challengePlatformSpriteIndex, reservedPlatformSprites)
      });
      if (random() > 0.35) coins.push({ x: x + width * 0.5, y: y - 44, taken: false });
      x += width;
    }
    const last = platforms[platforms.length - 1];
    const flagAnchor = platformFlagAnchors[last.sprite] || {};
    const flagX = Number.isFinite(flagAnchor.xRatio)
      ? last.x + last.w * flagAnchor.xRatio
      : last.x + last.w - 34;
    const flagSurfaceY = getPlatformSurfaceY(last, flagX);
    flag = { x: flagX, y: flagSurfaceY - 86 };
    [...new Set(platforms.map(platform => platform.sprite))].forEach(ensurePlatformSprite);
  };

  const triggerColtDeath = () => {
    if (lost) return;
    const lostCoins = score;
    deathStatusText = lostCoins > 0
      ? `${characterNames[selectedCharacter]} lost ${lostCoins} coins. Press R or Enter to start again.`
      : `${characterNames[selectedCharacter]} lost all coins. Press R or Enter to start again.`;
    lost = true;
    player.vx = 0;
    player.vy = 0;
    player.grounded = false;
    player.state = "death";
    stopRunningAudio();
    stopGameplayCues();
    if (selectedCharacter === "mrNieves") playMrNievesDeathAudio();
    else if (selectedCharacter === "mrsLevandoske") playMrsLevandoskeDeathAudio();
    else if (selectedCharacter === "mrsTrittel") playMrsTrittelDeathAudio();
    else if (selectedCharacter === "mrsKoch") playMrsKochDeathAudio();
    else if (selectedCharacter === "colt") playColtDeathAudio();
    deathStartedAt = performance.now();
    deathX = player.x;
    deathFallStartY = Math.min(player.y, gameViewportHeight - player.h + 6);
    deathY = deathFallStartY;
    deathFrameStamp = -1;
    const activeDeathVideo = selectedCharacter === "mrNieves"
      ? chooseMrNievesDeathVideo()
      : selectedCharacter === "mrsLevandoske"
        ? mrsLevandoskeDeathVideo
        : selectedCharacter === "mrsTrittel"
          ? mrsTrittelDeathVideo
          : selectedCharacter === "mrsKoch"
            ? chooseMrsKochDeathVideo()
        : deathVideo;
    ensureMediaSource(activeDeathVideo);
    try {
      activeDeathVideo.currentTime = 0;
    } catch {}
    if (selectedCharacter === "mrNieves") keepMrNievesDeathVideoPlaying();
    else if (selectedCharacter === "mrsLevandoske") keepMrsLevandoskeDeathVideoPlaying();
    else if (selectedCharacter === "mrsTrittel") keepMrsTrittelDeathVideoPlaying();
    else if (selectedCharacter === "mrsKoch") keepMrsKochDeathVideoPlaying();
    else keepDeathVideoPlaying();
    syncGameStatus();
  };

  const updateColtDeath = now => {
    if (!deathStartedAt) return;
    const elapsed = Math.max(0, (now - deathStartedAt) / 1000);
    deathY = deathFallStartY + 70 * elapsed + 420 * elapsed * elapsed;
    cameraX = Math.max(0, deathX - 230);
  };

  const coltDeathHasFallen = () => {
    if (!lost || !deathStartedAt) return false;
    return deathY > gameViewportHeight + 70 || performance.now() - deathStartedAt > 1600;
  };

  const finishRunAfterDeath = () => {
    if (deathLeaderboardHandled) return;
    deathLeaderboardHandled = true;
    const finalCoins = score;
    const finalSeconds = Math.max(1, Math.round(runTimeBankSeconds + Math.max(0, (deathStartedAt - levelStart) / 1000)));
    const finalDifficulty = normalizeDifficultyMode(difficultyMode);
    score = 0;
    scoreNode.textContent = score;
    if (leaderboardQualifies(finalCoins, finalSeconds, finalDifficulty)) {
      pendingLeaderboardEntry = { coins: finalCoins, seconds: finalSeconds, difficulty: finalDifficulty };
      if (leaderboardPromptsEnabled) {
        openLeaderboard();
      }
    }
    syncGameStatus();
  };

  const getColtHazardHitbox = () => ({
    left: player.x + 12,
    right: player.x + player.w - 9,
    top: player.y + 17,
    bottom: player.y + player.h - 5
  });

  const getLavaRockSprite = rock => {
    if (rock.videoSpecial) return getTransparentLavaRockVideoFrame(rock.videoSpecialIndex || 0);
    if (rock.shower) return ensureLavaRockShowerSprite(rock.showerType || 0);
    return ensureLavaRockSprite(rock.rockType);
  };

  const getLavaRockDrawBox = rock => {
    let ratio = 1;
    if (!rock.videoSpecial) {
      const sprite = rock.shower
        ? ensureLavaRockShowerSprite(rock.showerType || 0)
        : ensureLavaRockSprite(rock.rockType);
      const naturalWidth = sprite.complete ? sprite.naturalWidth : 0;
      const naturalHeight = sprite.complete ? sprite.naturalHeight : 0;
      if (rock.drawNaturalWidth !== naturalWidth || rock.drawNaturalHeight !== naturalHeight) {
        rock.drawRatio = naturalWidth ? naturalHeight / naturalWidth : 1.18;
        rock.drawNaturalWidth = naturalWidth;
        rock.drawNaturalHeight = naturalHeight;
      }
      ratio = rock.drawRatio;
    }
    const box = rock.drawBox || (rock.drawBox = { x: 0, y: 0, w: 0, h: 0 });
    box.x = rock.x;
    box.y = rock.y;
    box.w = rock.size;
    box.h = rock.size * ratio;
    return box;
  };

  const getLavaRockProfiles = rock => {
    if (rock.videoSpecial) return lavaRockVideoSpecialHitProfiles;
    if (rock.shower) {
      return lavaRockShowerHitProfiles[(rock.showerType || 0) % lavaRockShowerHitProfiles.length]
        || lavaRockShowerHitProfiles[0];
    }
    return lavaRockSingleHitProfiles[rock.rockType % lavaRockSingleHitProfiles.length] || lavaRockSingleHitProfiles[0];
  };

  const lavaRockHitsRect = (rock, rect) => {
    const box = getLavaRockDrawBox(rock);
    const profiles = getLavaRockProfiles(rock);
    for (const profile of profiles) {
      const x = box.x + box.w * profile.coreX;
      const y = box.y + box.h * profile.coreY;
      const rx = box.w * profile.rx;
      const ry = box.h * profile.ry;
      const closestX = Math.max(rect.left, Math.min(x, rect.right));
      const closestY = Math.max(rect.top, Math.min(y, rect.bottom));
      const normalizedX = (closestX - x) / rx;
      const normalizedY = (closestY - y) / ry;
      if (normalizedX * normalizedX + normalizedY * normalizedY <= 1) return true;
    }
    return false;
  };

  const lavaRockHasForwardCoverage = rock => {
    const box = getLavaRockDrawBox(rock);
    const profiles = getLavaRockProfiles(rock);
    for (const profile of profiles) {
      const x = box.x + box.w * profile.coreX;
      const y = box.y + box.h * profile.coreY;
      if (
        x > player.x + player.w &&
        x < cameraX + gameViewportWidth + 180 &&
        y < gameViewportHeight * 0.74
      ) return true;
    }
    return false;
  };

  const scheduleNextLavaRock = now => {
    const difficulty = Math.min(level, 8);
    const mode = getDifficultySettings();
    const interval = Math.max(
      lavaRockMinInterval * mode.rockIntervalMultiplier,
      (lavaRockBaseInterval - difficulty * 70) * mode.rockIntervalMultiplier
    );
    const jitter = Math.max(140, (540 - difficulty * 24) * mode.rockIntervalMultiplier);
    nextLavaRockAt = now + interval + Math.random() * jitter;
  };

  const scheduleNextLavaRockShower = now => {
    const difficulty = Math.min(level, 8);
    const mode = getDifficultySettings();
    const interval = Math.max(
      lavaRockShowerMinInterval * mode.showerIntervalMultiplier,
      (lavaRockShowerBaseInterval - difficulty * 260) * mode.showerIntervalMultiplier
    );
    nextLavaRockShowerAt = now + interval + Math.random() * (2600 * mode.showerIntervalMultiplier);
  };

  const spawnLavaRock = (now, xHint = null, forwardSpawn = false) => {
    const difficulty = Math.min(level, 8);
    const mode = getDifficultySettings();
    const speed = mode.rockSpeedMultiplier;
    const rockType = chooseRegularLavaRockSpriteIndex();
    ensureLavaRockSprite(rockType);
    const baseSize = 116 + Math.random() * 32 + difficulty * 2;
    const size = baseSize * (lavaRockSizeMultipliers[rockType] || 1);
    const minX = forwardSpawn ? Math.max(cameraX + gameViewportWidth * 0.48, player.x + 170) : cameraX + 54;
    const maxX = forwardSpawn ? cameraX + gameViewportWidth + 260 - size : cameraX + gameViewportWidth - size - 36;
    let x = Number.isFinite(xHint) ? xHint : minX + Math.random() * Math.max(1, maxX - minX);
    x = Math.max(minX, Math.min(maxX, x));
    const playerCenter = player.x + player.w / 2;
    const rockCoreOffset = size * (lavaRockHitProfiles[rockType]?.coreX || 0.35);
    if (Math.abs(x + rockCoreOffset - playerCenter) < 120) {
      x += x + rockCoreOffset < playerCenter ? -145 : 145;
      x = Math.max(minX, Math.min(maxX, x));
    }
    fallingLavaRocks.push({
      x,
      y: -size * (1.35 + Math.random() * 0.45),
      size,
      vx: (-0.78 - Math.random() * 0.54) * speed,
      vy: (3.45 + difficulty * 0.13 + Math.random() * 0.72) * speed,
      rockType,
      spin: (Math.random() - 0.5) * 0.08,
      angle: (Math.random() - 0.5) * 0.12,
      bornAt: now
    });
  };

  const spawnLavaRockShower = (now, showerType = 0) => {
    const difficulty = Math.min(level, 8);
    const mode = getDifficultySettings();
    const speed = mode.rockSpeedMultiplier;
    const isWideShower = showerType !== 0;
    ensureLavaRockShowerSprite(showerType);
    const size = isWideShower
      ? Math.min(gameViewportWidth * 0.72, 620 + difficulty * 12)
      : Math.min(gameViewportWidth * 0.52, 430 + difficulty * 8);
    const minX = Math.max(cameraX + gameViewportWidth * (isWideShower ? 0.02 : 0.08), player.x + 120);
    const maxX = cameraX + gameViewportWidth * (isWideShower ? 0.32 : 0.48);
    const x = minX + Math.random() * Math.max(1, maxX - minX);
    fallingLavaRocks.push({
      shower: true,
      showerType,
      x,
      y: -size * (1.05 + Math.random() * 0.2),
      size,
      vx: ((isWideShower ? -0.72 : -0.62) - Math.random() * 0.24) * speed,
      vy: ((isWideShower ? 2.65 : 2.85) + difficulty * 0.08 + Math.random() * 0.28) * speed,
      rockType: 0,
      spin: 0,
      angle: (Math.random() - 0.5) * 0.035,
      bornAt: now
    });
  };

  const spawnLavaRockVideoSpecial = (now, specialIndex = 0) => {
    const difficulty = Math.min(level, 8);
    const mode = getDifficultySettings();
    const speed = mode.rockSpeedMultiplier;
    const videoSpecialIndex = Math.max(0, Math.min(lavaRockVideoSpecials.length - 1, specialIndex));
    const size = Math.min(gameViewportWidth * 0.52, 430 + difficulty * 8);
    const minX = Math.max(cameraX + gameViewportWidth * 0.08, player.x + 140);
    const maxX = cameraX + gameViewportWidth * 0.48;
    const x = minX + Math.random() * Math.max(1, maxX - minX);
    const video = getLavaRockVideoSpecial(videoSpecialIndex);
    ensureMediaSource(video);
    try {
      video.currentTime = 0;
      lavaRockVideoFrameStamp = -1;
      lavaRockVideoFrameSource = -1;
    } catch {}
    keepLavaRockVideoSpecialPlaying(videoSpecialIndex);
    fallingLavaRocks.push({
      videoSpecial: true,
      videoSpecialIndex,
      x,
      y: -size * (1.05 + Math.random() * 0.2),
      size,
      vx: (-0.62 - Math.random() * 0.24) * speed,
      vy: (2.85 + difficulty * 0.08 + Math.random() * 0.28) * speed,
      rockType: 0,
      spin: 0,
      angle: (Math.random() - 0.5) * 0.035,
      bornAt: now
    });
  };

  const updateLavaRocks = (now, deltaScale) => {
    const difficulty = Math.min(level, 8);
    const mode = getDifficultySettings();
    const maxActiveRocks = Math.max(1, Math.min(mode.maxActiveRocks, 3 + Math.floor(difficulty / 2) + mode.activeRockBonus));
    if (!nextLavaRockAt) scheduleNextLavaRock(now + 500);
    if (!nextLavaRockShowerAt) scheduleNextLavaRockShower(now + 4200);
    if (now >= nextLavaRockAt) {
      const openSlots = maxActiveRocks - fallingLavaRocks.length;
      if (openSlots > 0) {
        const doubleDropChance = Math.min(0.82, (0.2 + difficulty * 0.025) * mode.doubleDropMultiplier);
        const drops = openSlots > 1 && Math.random() < doubleDropChance ? Math.min(openSlots, mode.maxDrops) : 1;
        const firstX = cameraX + gameViewportWidth * 0.38 + Math.random() * Math.max(1, gameViewportWidth * 0.68);
        for (let dropIndex = 0; dropIndex < drops; dropIndex += 1) {
          const spacing = 210 + Math.random() * 160;
          const direction = Math.random() < 0.5 ? -1 : 1;
          const xHint = dropIndex ? firstX + spacing * direction : firstX;
          spawnLavaRock(now + dropIndex * 90, xHint, true);
        }
      }
      scheduleNextLavaRock(now);
    }
    if (now >= nextLavaRockShowerAt) {
      const specialAlreadyActive = fallingLavaRocks.some(rock => rock.shower || rock.videoSpecial);
      if (!specialAlreadyActive && fallingLavaRocks.length <= maxActiveRocks - 2) {
        const specialChoice = Math.floor(Math.random() * (lavaRockVideoSpecials.length + lavaRockShowerSprites.length));
        if (specialChoice < lavaRockVideoSpecials.length) spawnLavaRockVideoSpecial(now, specialChoice);
        else spawnLavaRockShower(now, specialChoice - lavaRockVideoSpecials.length);
      }
      scheduleNextLavaRockShower(now);
    }
    const hasForwardCoverage = fallingLavaRocks.some(lavaRockHasForwardCoverage);
    if (!hasForwardCoverage && player.vx > moveSpeed * 0.65 && fallingLavaRocks.length < maxActiveRocks && now >= nextForwardLavaRockAt) {
      spawnLavaRock(now, player.x + 230 + Math.random() * 260, true);
      nextForwardLavaRockAt = now + mode.forwardCooldown;
    }
    let activeRockCount = 0;
    for (const rock of fallingLavaRocks) {
      rock.x += rock.vx * deltaScale;
      rock.y += rock.vy * deltaScale;
      rock.angle += rock.spin * 0.08 * deltaScale;
      const box = getLavaRockDrawBox(rock);
      const screenX = box.x - cameraX;
      if (box.y < gameViewportHeight + box.h + 80 && screenX > -box.w - 220 && screenX < gameViewportWidth + 360) {
        fallingLavaRocks[activeRockCount] = rock;
        activeRockCount += 1;
      }
    }
    fallingLavaRocks.length = activeRockCount;
    lavaRockVideoSpecials.forEach((video, index) => {
      const isActive = fallingLavaRocks.some(rock => rock.videoSpecial && rock.videoSpecialIndex === index);
      if (!isActive && !video.paused) video.pause();
    });
  };

  const completeFinishLanding = () => {
    const landingPlatform = finishPlatform || platforms[platforms.length - 1];
    if (!landingPlatform) return;
    const footX = Math.max(
      landingPlatform.x + 6,
      Math.min(landingPlatform.x + landingPlatform.w - 6, player.x + player.w / 2)
    );
    player.x = Math.max(
      landingPlatform.x + 4,
      Math.min(landingPlatform.x + landingPlatform.w - player.w - 4, footX - player.w / 2)
    );
    player.y = getPlatformSurfaceY(landingPlatform, player.x + player.w / 2) - player.h;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.groundPlatform = landingPlatform;
    player.state = "celebrate";
    finishLandingPending = false;
    won = true;
    runTimeBankSeconds += finishTouchElapsedSeconds;
    finishTouchElapsedSeconds = 0;
    if (selectedCharacter === "mrNieves") {
      chooseMrNievesCelebrationVideo();
      keepMrNievesCelebrationVideoPlaying();
    } else if (selectedCharacter === "mrsLevandoske") {
      chooseMrsLevandoskeCelebrationVideo();
      keepMrsLevandoskeCelebrationVideoPlaying();
    } else if (selectedCharacter === "mrsTrittel") {
      chooseMrsTrittelCelebrationVideo();
      keepMrsTrittelCelebrationVideoPlaying();
    } else if (selectedCharacter === "mrsKoch") {
      chooseMrsKochCelebrationVideo();
      keepMrsKochCelebrationVideoPlaying();
    } else {
      coltCelebrationAudioPending = true;
      coltCelebrationLastVideoTime = 0;
      try {
        coltCelebrationVideo.currentTime = 0;
      } catch {}
      keepColtCelebrationVideoPlaying();
    }
    scoreNode.textContent = score;
    if (nextLevelButton) nextLevelButton.disabled = false;
    syncGameStatus();
  };

  const beginFinishLanding = now => {
    if (finishLandingPending || won || lost) return;
    finishPlatform = platforms[platforms.length - 1] || null;
    if (!finishPlatform) return;
    stopRunningAudio();
    if (selectedCharacter === "mrNieves") playMrNievesCelebrationAudio();
    else if (selectedCharacter === "mrsLevandoske") playMrsLevandoskeCelebrationAudio();
    else if (selectedCharacter === "mrsTrittel") playMrsTrittelCelebrationAudio();
    else if (selectedCharacter === "mrsKoch") playMrsKochCelebrationAudio();
    finishLandingPending = true;
    finishTouchElapsedSeconds = Math.max(0, (now - levelStart) / 1000);
    if (nextLevelButton) nextLevelButton.disabled = true;
    fallingLavaRocks = [];
    nextLavaRockAt = 0;
    nextForwardLavaRockAt = 0;
    nextLavaRockShowerAt = 0;
    player.vx = 0;
    const minPlayerX = finishPlatform.x + 4;
    const maxPlayerX = Math.max(minPlayerX, finishPlatform.x + finishPlatform.w - player.w - 4);
    player.x = Math.max(minPlayerX, Math.min(maxPlayerX, player.x));
    const surfaceY = getPlatformSurfaceY(finishPlatform, player.x + player.w / 2);
    const alreadyLanded = player.grounded && player.groundPlatform === finishPlatform;
    if (alreadyLanded || player.y + player.h >= surfaceY - 1) {
      completeFinishLanding();
      return;
    }
    player.grounded = false;
    player.groundPlatform = null;
    player.state = "leap";
    if (selectedCharacter === "mrNieves") chooseMrNievesInAirVideo();
    if (selectedCharacter === "mrsLevandoske") chooseMrsLevandoskeJumpVideo();
    if (selectedCharacter === "mrsTrittel") keepMrsTrittelJumpVideoPlaying();
    if (selectedCharacter === "mrsKoch") keepMrsKochJumpVideoPlaying();
    stopRunningAudio();
    syncGameStatus();
  };

  const updateFinishLanding = deltaScale => {
    if (!finishLandingPending || !finishPlatform) return;
    const mode = getDifficultySettings();
    const currentGravity = gravity * mode.gravityMultiplier;
    const previousVerticalVelocity = player.vy;
    player.vy += currentGravity * deltaScale;
    player.y += previousVerticalVelocity * deltaScale + currentGravity * deltaScale * (deltaScale + 1) / 2;
    const minPlayerX = finishPlatform.x + 4;
    const maxPlayerX = Math.max(minPlayerX, finishPlatform.x + finishPlatform.w - player.w - 4);
    player.x = Math.max(minPlayerX, Math.min(maxPlayerX, player.x));
    const surfaceY = getPlatformSurfaceY(finishPlatform, player.x + player.w / 2);
    if (player.y + player.h >= surfaceY) {
      completeFinishLanding();
      return;
    }
    player.grounded = false;
    player.groundPlatform = null;
    player.state = "leap";
  };

  const resetLevel = (newSeed = false, keepRun = false, preservePendingLeaderboardEntry = false) => {
    jumpConsumed = false;
    if (newSeed) {
      levelSeed = Date.now() + Math.floor(Math.random() * 9999);
      chooseLevelBackground();
      chooseStartingPlatformSprite();
    }
    ensureBackgroundSprite(currentBackgroundIndex);
    animatedBackgroundReadyAt = performance.now() + 1200;
    animatedBackgroundVideos.forEach((video, index) => {
      if (index !== currentBackgroundIndex && !video.paused) video.pause();
    });
    generateLevel();
    Object.assign(player, { x: 48, y: 300, vx: 0, vy: 0, grounded: false, groundPlatform: null, facing: 1, state: "idle", jumpPrepUntil: 0 });
    cameraX = 0;
    if (!keepRun) {
      score = 0;
      runTimeBankSeconds = 0;
      if (!preservePendingLeaderboardEntry) pendingLeaderboardEntry = null;
      leaderboardOpenedAt = 0;
      if (leaderboardPanel) leaderboardPanel.hidden = true;
    }
    won = false;
    lost = false;
    finishLandingPending = false;
    finishPlatform = null;
    finishTouchElapsedSeconds = 0;
    coltCelebrationAudioPending = false;
    coltCelebrationLastVideoTime = 0;
    deathLeaderboardHandled = false;
    deathStatusText = "";
    deathStartedAt = 0;
    deathX = 0;
    deathY = 0;
    deathFallStartY = 0;
    fallingLavaRocks = [];
    stopRunningAudio();
    const mode = getDifficultySettings();
    nextLavaRockAt = performance.now() + 1400 * mode.rockIntervalMultiplier;
    nextForwardLavaRockAt = performance.now() + mode.forwardCooldown;
    nextLavaRockShowerAt = performance.now() + (3200 + Math.random() * 1800) * mode.showerIntervalMultiplier;
    deathVideo.pause();
    coltCelebrationVideo.pause();
    try {
      coltCelebrationVideo.currentTime = 0;
    } catch {}
    mrNievesDeathVideos.forEach(video => video.pause());
    mrsLevandoskeDeathVideo.pause();
    mrsTrittelDeathVideo.pause();
    mrsKochDeathVideos.forEach(video => video.pause());
    stopGameplayCues();
    coltDeathAudios.forEach(stopAndRewindAudio);
    coltCelebrationAudios.forEach(audio => {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {}
    });
    mrNievesDeathAudios.forEach(audio => {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {}
    });
    mrNievesCelebrationAudios.forEach(audio => {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {}
    });
    mrsLevandoskeCueAudios.forEach(stopAndRewindAudio);
    mrsTrittelDeathAudios.forEach(stopAndRewindAudio);
    mrsTrittelCelebrationAudios.forEach(stopAndRewindAudio);
    mrsKochDeathAudios.forEach(stopAndRewindAudio);
    mrsKochCelebrationAudios.forEach(stopAndRewindAudio);
    lavaRockVideoSpecials.forEach(video => video.pause());
    lavaRockVideoFrameStamp = -1;
    lavaRockVideoFrameSource = -1;
    lastSimulationFrameAt = 0;
    levelStart = performance.now();
    levelDurationSeconds = getLevelDurationSeconds();
    syncGameStatus();
    levelNode.textContent = level;
    scoreNode.textContent = score;
    setTimeDisplay(levelDurationSeconds.toFixed(1));
    if (nextLevelButton) nextLevelButton.disabled = true;
    canvas.focus({ preventScroll: true });
  };

  const nextLevel = () => {
    level += 1;
    resetLevel(true, true);
    playGameplayCue(nextLevelAudio);
  };

  const drawDeathColt = () => {
    const isMrNieves = selectedCharacter === "mrNieves";
    const isMrsLevandoske = selectedCharacter === "mrsLevandoske";
    const isMrsTrittel = selectedCharacter === "mrsTrittel";
    const isMrsKoch = selectedCharacter === "mrsKoch";
    const drawW = (isMrNieves ? 144 : isMrsLevandoske ? 126 : isMrsTrittel ? 128 : isMrsKoch ? 130 : 178) * deathColtDrawScale;
    const drawH = (isMrNieves ? 178 : isMrsLevandoske ? 176 : isMrsTrittel ? 194 : isMrsKoch ? 194 : 132) * deathColtDrawScale;
    const x = Math.round(deathX - cameraX + player.w / 2);
    const y = Math.round(deathY + player.h - drawH + (isMrNieves ? 22 : isMrsLevandoske ? 14 : isMrsTrittel ? 16 : isMrsKoch ? 16 : 8));
    const mrNievesDeathReady = isMrNieves && getMrNievesDeathVideo().readyState >= 2;
    const deathFrame = isMrNieves
      ? getTransparentMrNievesDeathFrame() || getTransparentMrNievesIdleFrame()
      : isMrsLevandoske
        ? (mrsLevandoskeDeathVideo.readyState >= 2 ? mrsLevandoskeDeathVideo : getMrsLevandoskeIdleVideo())
        : isMrsTrittel
          ? (mrsTrittelDeathVideo.readyState >= 2 ? mrsTrittelDeathVideo : getMrsTrittelIdleVideo())
        : isMrsKoch
          ? (getMrsKochDeathVideo().readyState >= 2 ? getMrsKochDeathVideo() : getMrsKochIdleVideo())
        : getTransparentDeathFrame();
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(player.facing, 1);
    ctx.shadowColor = "rgba(0, 0, 0, 0.44)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 8;
    if (deathFrame) {
      if (isMrNieves && mrNievesDeathReady) keepMrNievesDeathVideoPlaying();
      else if (isMrNieves) keepMrNievesIdleVideoPlaying();
      else if (isMrsLevandoske && mrsLevandoskeDeathVideo.readyState >= 2) keepMrsLevandoskeDeathVideoPlaying();
      else if (isMrsLevandoske) keepMrsLevandoskeIdleVideoPlaying();
      else if (isMrsTrittel && mrsTrittelDeathVideo.readyState >= 2) keepMrsTrittelDeathVideoPlaying();
      else if (isMrsTrittel) keepMrsTrittelIdleVideoPlaying();
      else if (isMrsKoch && getMrsKochDeathVideo().readyState >= 2) keepMrsKochDeathVideoPlaying();
      else if (isMrsKoch) keepMrsKochIdleVideoPlaying();
      else keepDeathVideoPlaying();
      ctx.drawImage(deathFrame, -drawW / 2, 0, drawW, drawH);
    } else if (!isMrNieves && !isMrsLevandoske && !isMrsTrittel && !isMrsKoch && coltSprites.deathLoading.complete && coltSprites.deathLoading.naturalWidth) {
      ctx.drawImage(coltSprites.deathLoading, -drawW / 2, 0, drawW, drawH);
    } else {
      ctx.fillStyle = "#7b0b31";
      ctx.fillRect(-player.w / 2, drawH - player.h, player.w, player.h);
    }
    ctx.restore();
  };

  const getMrNievesPlatformVisualOffset = () => {
    if (!player.grounded || !player.groundPlatform) return 0;
    const platform = player.groundPlatform;
    const spriteIndex = platform.sprite % platformSprites.length;
    const footX = player.x + player.w / 2;
    const drawW = spriteIndex === smallPlatformSpriteIndex ? Math.max(platform.w + 28, platform.w * 1.14) : Math.max(platform.w + 72, platform.w * 1.22);
    const imageLeft = platform.x - (drawW - platform.w) / 2;
    const localX = Math.max(0, Math.min(1, (footX - imageLeft) / drawW));
    if (spriteIndex === 14) {
      if (localX < 0.35) return 4;
      if (localX > 0.82) return -12;
      return 4 + ((localX - 0.35) / 0.47) * -16;
    }
    return 0;
  };

  const drawColt = () => {
    if (lost) {
      drawDeathColt();
      return;
    }
    const runFrames = [coltSprites.run, coltSprites.run2, coltSprites.run3];
    const runFrame = Math.floor(performance.now() / 115) % runFrames.length;
    const sprite = player.state === "run"
      ? runFrames[runFrame]
      : coltSprites[player.state] || coltSprites.idle;
    const isMrNieves = selectedCharacter === "mrNieves";
    const isMrsLevandoske = selectedCharacter === "mrsLevandoske";
    const isMrsTrittel = selectedCharacter === "mrsTrittel";
    const isMrsKoch = selectedCharacter === "mrsKoch";
    const isHumanRunner = isMrNieves || isMrsLevandoske || isMrsTrittel || isMrsKoch;
    const mrNievesIsJumping = isMrNieves && player.state === "jumpPrep";
    const mrNievesIsInAir = isMrNieves && player.state === "leap";
    const mrNievesIsRunning = isMrNieves && player.state === "run";
    const mrNievesIsCelebrating = isMrNieves && player.state === "celebrate";
    const mrsLevandoskeIsJumping = isMrsLevandoske && (player.state === "jumpPrep" || player.state === "leap");
    const mrsLevandoskeIsRunning = isMrsLevandoske && player.state === "run";
    const mrsLevandoskeIsCelebrating = isMrsLevandoske && player.state === "celebrate";
    const mrsTrittelIsJumping = isMrsTrittel && (player.state === "jumpPrep" || player.state === "leap");
    const mrsTrittelIsRunning = isMrsTrittel && player.state === "run";
    const mrsTrittelIsCelebrating = isMrsTrittel && player.state === "celebrate";
    const mrsKochIsJumping = isMrsKoch && (player.state === "jumpPrep" || player.state === "leap");
    const mrsKochIsRunning = isMrsKoch && player.state === "run";
    const mrsKochIsCelebrating = isMrsKoch && player.state === "celebrate";
    const coltIsCelebrating = !isHumanRunner && player.state === "celebrate";
    const drawW = isMrNieves
      ? (mrNievesIsJumping ? 154 : mrNievesIsInAir ? 150 : mrNievesIsCelebrating ? 132 : 128)
      : isMrsLevandoske
        ? (mrsLevandoskeIsJumping ? 122 : mrsLevandoskeIsRunning ? 112 : 108)
        : isMrsTrittel
          ? (mrsTrittelIsJumping ? 116 : mrsTrittelIsRunning ? 112 : 110)
        : isMrsKoch
          ? (mrsKochIsJumping ? 122 : mrsKochIsRunning ? 112 : 110)
        : coltIsCelebrating ? 180 : player.state === "idle" ? 154 : player.state === "run" ? 170 : player.state === "leap" ? 164 : player.state === "jumpPrep" ? 132 : 124;
    const drawH = isMrNieves
      ? (mrNievesIsJumping ? 142 : mrNievesIsInAir ? 140 : mrNievesIsCelebrating ? 154 : 154)
      : isMrsLevandoske
        ? (mrsLevandoskeIsJumping ? 174 : mrsLevandoskeIsRunning ? 170 : 168)
        : isMrsTrittel
          ? (mrsTrittelIsJumping ? 176 : mrsTrittelIsRunning ? 170 : 162)
        : isMrsKoch
          ? (mrsKochIsJumping ? 176 : mrsKochIsRunning ? 170 : 168)
        : coltIsCelebrating ? 123 : player.state === "idle" ? 104 : player.state === "run" ? 100 : player.state === "leap" ? 112 : player.state === "jumpPrep" ? 100 : 84;
    const x = Math.round(player.x - cameraX + player.w / 2);
    const mrsTrittelIdlePlatformOffset = getSampledPlatformOffset(
      getMrsTrittelIdleVideo(),
      846,
      drawH,
      mrsTrittelIdleBottomPaddingSamples[mrsTrittelIdleIndex],
      10
    );
    const mrsKochIdlePlatformOffset = getSampledPlatformOffset(
      getMrsKochIdleVideo(),
      840,
      drawH,
      mrsKochIdleBottomPaddingSamples[mrsKochIdleIndex],
      10
    );
    const platformVisualOffset = isMrNieves
      ? 10 + getMrNievesPlatformVisualOffset()
      : isMrsLevandoske
        ? (mrsLevandoskeIsJumping ? 18 : mrsLevandoskeIsRunning ? 19 : mrsLevandoskeIsCelebrating ? 14 : 4)
        : isMrsTrittel
          ? (mrsTrittelIsJumping ? 16 : mrsTrittelIsRunning ? 17 : mrsTrittelIsCelebrating ? 7 : mrsTrittelIdlePlatformOffset)
          : isMrsKoch
            ? (mrsKochIsJumping ? 16 : mrsKochIsRunning ? 19 : mrsKochIsCelebrating ? 14 : mrsKochIdlePlatformOffset)
            : 8;
    const y = Math.round(player.y + player.h - drawH + platformVisualOffset);
    ctx.save();
    if (!isHumanRunner) ctx.imageSmoothingEnabled = false;
    ctx.translate(x, y);
    ctx.scale(player.facing, 1);
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 8;
    const mrNievesFrame = isMrNieves
      ? (mrNievesIsJumping ? getTransparentMrNievesJumpFrame() || getTransparentMrNievesIdleFrame() : mrNievesIsInAir ? getTransparentMrNievesInAirFrame() || getTransparentMrNievesJumpFrame() || getTransparentMrNievesIdleFrame() : mrNievesIsCelebrating ? getTransparentMrNievesCelebrationFrame() || getTransparentMrNievesIdleFrame() : mrNievesIsRunning ? getTransparentMrNievesRunFrame() || getTransparentMrNievesIdleFrame() : getTransparentMrNievesIdleFrame())
      : null;
    const mrsLevandoskeFrame = isMrsLevandoske
      ? (mrsLevandoskeIsJumping
          ? (getMrsLevandoskeJumpVideo().readyState >= 2 ? getMrsLevandoskeJumpVideo() : getMrsLevandoskeIdleVideo())
          : mrsLevandoskeIsRunning
            ? (mrsLevandoskeRunVideo.readyState >= 2 ? mrsLevandoskeRunVideo : getMrsLevandoskeIdleVideo())
            : mrsLevandoskeIsCelebrating
              ? (getMrsLevandoskeCelebrationVideo().readyState >= 2 ? getMrsLevandoskeCelebrationVideo() : getMrsLevandoskeIdleVideo())
            : getMrsLevandoskeIdleVideo())
      : null;
    const mrsTrittelFrame = isMrsTrittel
      ? (mrsTrittelIsJumping
          ? (getMrsTrittelJumpVideo().readyState >= 2 ? getMrsTrittelJumpVideo() : getMrsTrittelIdleVideo())
          : mrsTrittelIsRunning
            ? (mrsTrittelRunVideo.readyState >= 2 ? mrsTrittelRunVideo : getMrsTrittelIdleVideo())
            : mrsTrittelIsCelebrating
              ? (getMrsTrittelCelebrationVideo().readyState >= 2 ? getMrsTrittelCelebrationVideo() : getMrsTrittelIdleVideo())
            : getMrsTrittelIdleVideo())
      : null;
    const mrsKochFrame = isMrsKoch
      ? (mrsKochIsJumping
          ? (getMrsKochJumpVideo().readyState >= 2 ? getMrsKochJumpVideo() : getMrsKochIdleVideo())
          : mrsKochIsRunning
            ? (mrsKochRunVideo.readyState >= 2 ? mrsKochRunVideo : getMrsKochIdleVideo())
            : mrsKochIsCelebrating
              ? (getMrsKochCelebrationVideo().readyState >= 2 ? getMrsKochCelebrationVideo() : getMrsKochIdleVideo())
            : getMrsKochIdleVideo())
      : null;
    const idleFrame = !isHumanRunner && player.state === "idle" ? getTransparentIdleFrame() : null;
    const runningFrame = !isHumanRunner && player.state === "run" ? getTransparentRunFrame() : null;
    const leapFrame = !isHumanRunner && player.state === "leap" ? getTransparentLeapFrame() : null;
    const coltCelebrationFrame = coltIsCelebrating ? getTransparentColtCelebrationFrame() : null;
    if (mrsKochFrame) {
      if (mrsKochIsJumping && getMrsKochJumpVideo().readyState >= 2) keepMrsKochJumpVideoPlaying();
      else if (mrsKochIsRunning && mrsKochRunVideo.readyState >= 2) keepMrsKochRunVideoPlaying();
      else if (mrsKochIsCelebrating && getMrsKochCelebrationVideo().readyState >= 2) keepMrsKochCelebrationVideoPlaying();
      else keepMrsKochIdleVideoPlaying();
      ctx.drawImage(mrsKochFrame, -drawW / 2, 0, drawW, drawH);
    } else if (mrsTrittelFrame) {
      if (mrsTrittelIsJumping && getMrsTrittelJumpVideo().readyState >= 2) keepMrsTrittelJumpVideoPlaying();
      else if (mrsTrittelIsRunning && mrsTrittelRunVideo.readyState >= 2) keepMrsTrittelRunVideoPlaying();
      else if (mrsTrittelIsCelebrating && getMrsTrittelCelebrationVideo().readyState >= 2) keepMrsTrittelCelebrationVideoPlaying();
      else keepMrsTrittelIdleVideoPlaying();
      ctx.drawImage(mrsTrittelFrame, -drawW / 2, 0, drawW, drawH);
    } else if (mrsLevandoskeFrame) {
      if (mrsLevandoskeIsJumping && getMrsLevandoskeJumpVideo().readyState >= 2) keepMrsLevandoskeJumpVideoPlaying();
      else if (mrsLevandoskeIsRunning && mrsLevandoskeRunVideo.readyState >= 2) keepMrsLevandoskeRunVideoPlaying();
      else if (mrsLevandoskeIsCelebrating && getMrsLevandoskeCelebrationVideo().readyState >= 2) keepMrsLevandoskeCelebrationVideoPlaying();
      else keepMrsLevandoskeIdleVideoPlaying();
      ctx.drawImage(mrsLevandoskeFrame, -drawW / 2, 0, drawW, drawH);
    } else if (mrNievesFrame) {
      if (mrNievesIsCelebrating && getMrNievesCelebrationVideo().readyState >= 2) keepMrNievesCelebrationVideoPlaying();
      else if (mrNievesIsInAir && getMrNievesInAirVideo().readyState >= 2) keepMrNievesInAirVideoPlaying();
      else if (mrNievesIsRunning && mrNievesRunVideo.readyState >= 2) keepMrNievesRunVideoPlaying();
      else keepMrNievesIdleVideoPlaying();
      ctx.drawImage(mrNievesFrame, -drawW / 2, 0, drawW, drawH);
    } else if (idleFrame) {
      keepIdleVideoPlaying();
      ctx.drawImage(idleFrame, -drawW / 2, 0, drawW, drawH);
    } else if (runningFrame) {
      keepRunVideoPlaying();
      ctx.drawImage(runningFrame, -drawW / 2, 0, drawW, drawH);
    } else if (leapFrame) {
      keepLeapVideoPlaying();
      ctx.drawImage(leapFrame, -drawW / 2, 0, drawW, drawH);
    } else if (coltCelebrationFrame) {
      keepColtCelebrationVideoPlaying();
      const celebrationVideoTime = coltCelebrationVideo.currentTime;
      if (celebrationVideoTime < coltCelebrationLastVideoTime - 0.25) {
        coltCelebrationAudioPending = true;
      }
      if (coltCelebrationAudioPending && celebrationVideoTime >= coltCelebrationAudioCueSeconds) {
        coltCelebrationAudioPending = false;
        playColtCelebrationAudio();
      }
      coltCelebrationLastVideoTime = celebrationVideoTime;
      ctx.drawImage(coltCelebrationFrame, -drawW / 2, 0, drawW, drawH);
    } else if (!isHumanRunner && sprite.complete && sprite.naturalWidth) {
      ctx.drawImage(sprite, -drawW / 2, 0, drawW, drawH);
    } else if (!isHumanRunner) {
      ctx.fillStyle = "#7b0b31";
      ctx.fillRect(-player.w / 2, drawH - player.h, player.w, player.h);
    } else if (isMrsKoch) {
      keepMrsKochIdleVideoPlaying();
    } else if (isMrsTrittel) {
      keepMrsTrittelIdleVideoPlaying();
    } else if (isMrsLevandoske) {
      keepMrsLevandoskeIdleVideoPlaying();
    } else {
      keepMrNievesIdleVideoPlaying();
    }
    ctx.restore();
  };

  const drawSelectPreview = (previewCanvas, frame, width, height, bottomPadding = 8) => {
    if (!previewCanvas || !frame) return;
    const previewContext = previewCanvas.getContext("2d");
    if (!previewContext) return;
    const renderScale = previewCanvas.width / 300;
    const renderWidth = width * renderScale;
    const renderHeight = height * renderScale;
    const renderBottomPadding = bottomPadding * renderScale;
    previewContext.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewContext.save();
    previewContext.translate(previewCanvas.width / 2, previewCanvas.height - renderBottomPadding);
    previewContext.shadowColor = "rgba(0, 0, 0, 0.34)";
    previewContext.shadowBlur = 10 * renderScale;
    previewContext.shadowOffsetY = 6 * renderScale;
    previewContext.imageSmoothingEnabled = true;
    previewContext.imageSmoothingQuality = "high";
    previewContext.drawImage(frame, -renderWidth / 2, -renderHeight, renderWidth, renderHeight);
    previewContext.restore();
  };

  const drawCharacterSelectPreviews = () => {
    if (!characterSelectOpen) return;
    keepIdleVideoPlaying();
    keepMrNievesIdleVideoPlaying();
    keepMrsLevandoskeIdleVideoPlaying();
    drawSelectPreview(selectColtCanvas, getTransparentIdleFrame(), 242, 176, 12);
    drawSelectPreview(selectMrNievesCanvas, getTransparentMrNievesIdleFrame(), 174, 198, 2);
    drawSelectPreview(selectMrsLevandoskeCanvas, getMrsLevandoskeIdleVideo(), 140, 198, 2);
    if (getMrsTrittelIdleVideo().readyState >= 2) {
      drawSelectPreview(selectMrsTrittelCanvas, getMrsTrittelIdleVideo(), 135, 198, 2);
    }
    if (getMrsKochIdleVideo().readyState >= 2) {
      drawSelectPreview(selectMrsKochCanvas, getMrsKochIdleVideo(), 136, 198, 0);
    }
  };

  const coverDrawRectCache = new WeakMap();
  const getCoverDrawRect = (media, sourceW, sourceH) => {
    const cacheKey = `${gameViewportWidth}x${gameViewportHeight}:${sourceW}x${sourceH}`;
    const cached = coverDrawRectCache.get(media);
    if (cached && cached.key === cacheKey) return cached;
    const scale = Math.max(gameViewportWidth / sourceW, gameViewportHeight / sourceH);
    const drawW = sourceW * scale;
    const drawH = sourceH * scale;
    const rect = {
      key: cacheKey,
      x: (gameViewportWidth - drawW) / 2,
      y: (gameViewportHeight - drawH) / 2,
      w: drawW,
      h: drawH
    };
    coverDrawRectCache.set(media, rect);
    return rect;
  };

  const drawCoverImage = image => {
    if (!image.complete || !image.naturalWidth) return false;
    const rect = getCoverDrawRect(image, image.naturalWidth, image.naturalHeight);
    ctx.drawImage(image, rect.x, rect.y, rect.w, rect.h);
    return true;
  };

  const drawCoverVideo = video => {
    if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) return false;
    const rect = getCoverDrawRect(video, video.videoWidth, video.videoHeight);
    ctx.drawImage(video, rect.x, rect.y, rect.w, rect.h);
    return true;
  };

  const drawLevelBackground = () => {
    const w = gameViewportWidth;
    const h = gameViewportHeight;
    const background = ensureBackgroundSprite(currentBackgroundIndex);
    const animatedBackground = animatedBackgroundVideos[currentBackgroundIndex];
    const useAnimatedBackground = animatedBackground && performance.now() >= animatedBackgroundReadyAt;
    if (useAnimatedBackground) keepBackgroundVideoPlaying(animatedBackground);
    const backgroundDrawn = useAnimatedBackground
      ? drawCoverVideo(animatedBackground) || drawCoverImage(background)
      : drawCoverImage(background);
    if (backgroundDrawn) {
      ctx.fillStyle = backgroundVignette;
      ctx.fillRect(0, 0, w, h);
      return;
    }
    ctx.fillStyle = fallbackSkyGradient;
    ctx.fillRect(0, 0, w, h);
  };

  const drawPlatform = platform => {
    const spriteIndex = platform.sprite % platformSprites.length;
    const sprite = platformSprites[spriteIndex];
    const surfaceRatio = platformSurfaceRatios[spriteIndex] || 0.22;
    const x = platform.x - cameraX;
    const { drawW, drawH } = getPlatformDrawSize(platform);
    const drawX = Math.round(x - (drawW - platform.w) / 2);
    const drawY = Math.round(platform.y - drawH * surfaceRatio);
    if (sprite.complete && sprite.naturalWidth) {
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(sprite, drawX, drawY, drawW, drawH);
      ctx.restore();
      return;
    }
  };

  const drawLavaRock = rock => {
    const sprite = getLavaRockSprite(rock);
    const box = getLavaRockDrawBox(rock);
    const screenX = box.x - cameraX;
    if (screenX > gameViewportWidth + 260 || screenX + box.w < -220 || box.y > gameViewportHeight + 160) return;
    ctx.save();
    ctx.translate(screenX + box.w / 2, box.y + box.h / 2);
    ctx.rotate(rock.angle);
    ctx.shadowColor = "rgba(255, 78, 18, 0.45)";
    ctx.shadowBlur = 16;
    if (rock.videoSpecial && sprite) {
      keepLavaRockVideoSpecialPlaying(rock.videoSpecialIndex || 0);
      ctx.drawImage(sprite, -box.w / 2, -box.h / 2, box.w, box.h);
    } else if (sprite && sprite.complete && sprite.naturalWidth) {
      ctx.drawImage(sprite, -box.w / 2, -box.h / 2, box.w, box.h);
    } else {
      const gradient = ctx.createRadialGradient(0, 0, box.w * 0.08, 0, 0, box.w * 0.34);
      gradient.addColorStop(0, "#ffb21f");
      gradient.addColorStop(0.35, "#f34217");
      gradient.addColorStop(1, "#171012");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, box.w * 0.26, box.h * 0.2, -0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const draw = () => {
    const w = gameViewportWidth;
    const h = gameViewportHeight;
    syncCharacterVideoPlayback();
    drawLevelBackground();
    platforms.forEach(platform => {
      const x = platform.x - cameraX;
      if (x > w + 160 || x + platform.w < -160) return;
      drawPlatform(platform);
    });
    let hasVisibleCoin = false;
    coins.forEach(coin => {
      if (coin.taken) return;
      const x = coin.x - cameraX;
      if (x < -40 || x > w + 40) return;
      hasVisibleCoin = true;
      const coinSize = 58;
      keepCoinVideoPlaying();
      const transparentCoinFrame = getTransparentCoinFrame();
      if (transparentCoinFrame) {
        ctx.save();
        ctx.shadowColor = "rgba(255, 82, 21, 0.52)";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(x, coin.y, coinSize / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(transparentCoinFrame, x - coinSize / 2, coin.y - coinSize / 2, coinSize, coinSize);
        ctx.restore();
      } else if (coinSprite.complete && coinSprite.naturalWidth) {
        ctx.save();
        ctx.shadowColor = "rgba(255, 82, 21, 0.52)";
        ctx.shadowBlur = 12;
        ctx.drawImage(coinSprite, x - coinSize / 2, coin.y - coinSize / 2, coinSize, coinSize);
        ctx.restore();
      }
    });
    if (!hasVisibleCoin && !coinVideo.paused) coinVideo.pause();
    const flagX = flag.x - cameraX;
    const flagIsVisible = flagX > -140 && flagX < w + 140;
    if (flagIsVisible) keepFlagVideoPlaying();
    else if (!flagVideo.paused) flagVideo.pause();
    const transparentFlagFrame = flagIsVisible ? getTransparentFlagFrame() : null;
    if (flagIsVisible && transparentFlagFrame) {
      keepFlagVideoPlaying();
      const flagDrawW = 118;
      const flagDrawH = 132;
      ctx.save();
      ctx.shadowColor = "rgba(255, 82, 21, 0.45)";
      ctx.shadowBlur = 16;
      ctx.drawImage(transparentFlagFrame, flagX - 31, flag.y - 38, flagDrawW, flagDrawH);
      ctx.restore();
    } else if (flagIsVisible) {
      ctx.strokeStyle = "#f4f2f3";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(flagX, flag.y);
      ctx.lineTo(flagX, flag.y + 86);
      ctx.stroke();
      ctx.fillStyle = "#7b0b31";
      ctx.beginPath();
      ctx.moveTo(flagX + 3, flag.y + 6);
      ctx.lineTo(flagX + 70, flag.y + 24);
      ctx.lineTo(flagX + 3, flag.y + 44);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#d9dde0";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    fallingLavaRocks.forEach(drawLavaRock);
    if (!initialCharacterSelectionPending) drawColt();
    drawCharacterSelectPreviews();
    if (won || coltDeathHasFallen()) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
      ctx.fillRect(0, 0, w, h);
      if (won) {
        const playerScreenCenter = player.x - cameraX + player.w / 2;
        const panelW = Math.min(465, w - 40);
        const panelH = 96;
        const panelX = playerScreenCenter < w / 2 ? w - panelW - 20 : 20;
        const panelY = 20;
        ctx.fillStyle = "rgba(20, 4, 12, 0.84)";
        ctx.fillRect(panelX, panelY, panelW, panelH);
        ctx.strokeStyle = "rgba(248, 220, 232, 0.72)";
        ctx.lineWidth = 2;
        ctx.strokeRect(panelX, panelY, panelW, panelH);
        ctx.fillStyle = "#f8dce8";
        ctx.textAlign = "center";
        ctx.font = "900 34px Arial";
        ctx.fillText("Finish Flag Reached!", panelX + panelW / 2, panelY + 40);
        ctx.font = "800 17px Arial";
        ctx.fillText("Press Enter for Next Level or R to Restart.", panelX + panelW / 2, panelY + 72);
      } else {
        ctx.fillStyle = "#f8dce8";
        ctx.font = "900 48px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Try Again", w / 2, h / 2 - 10);
        ctx.font = "800 20px Arial";
        ctx.fillText("Press R or Enter to Restart.", w / 2, h / 2 + 28);
      }
    }
  };

  const update = frameNow => {
    const now = Number.isFinite(frameNow) ? frameNow : performance.now();
    const targetFrameMs = 1000 / 60;
    const frameElapsedMs = lastSimulationFrameAt ? Math.max(0, now - lastSimulationFrameAt) : targetFrameMs;
    const deltaScale = Math.min(4, frameElapsedMs / targetFrameMs);
    lastSimulationFrameAt = now;
    const overlayOpen = characterSelectOpen || (leaderboardPanel && !leaderboardPanel.hidden);
    if (overlayOpen && lastOverlayFrameAt && now - lastOverlayFrameAt < 1000 / 30) {
      animationId = requestAnimationFrame(update);
      return;
    }
    lastOverlayFrameAt = overlayOpen ? now : 0;
    if (leaderboardPanel && !leaderboardPanel.hidden && !won && !lost) {
      draw();
      animationId = requestAnimationFrame(update);
      return;
    }
    if (characterSelectOpen) {
      draw();
      animationId = requestAnimationFrame(update);
      return;
    }
    if (!won && !lost) {
      if (finishLandingPending) {
        updateFinishLanding(deltaScale);
        cameraX = Math.max(0, player.x - 230);
        stopRunningAudio();
        draw();
        animationId = requestAnimationFrame(update);
        return;
      }
      const mode = getDifficultySettings();
      const currentMoveSpeed = moveSpeed * mode.playerSpeedMultiplier;
      const currentJumpPower = jumpPower * mode.jumpPowerMultiplier;
      const currentGravity = gravity * mode.gravityMultiplier;
      const elapsedSeconds = (now - levelStart) / 1000;
      const remainingSeconds = Math.max(0, levelDurationSeconds - elapsedSeconds);
      if (remainingSeconds <= 0) {
        triggerColtDeath();
        setTimeDisplay("0.0");
        draw();
        animationId = requestAnimationFrame(update);
        return;
      }
      const wasGrounded = player.grounded;
      player.vx = 0;
      if (keys.left) {
        player.vx = -currentMoveSpeed;
        player.facing = -1;
      }
      if (keys.right) {
        player.vx = currentMoveSpeed;
        player.facing = 1;
      }
      if (keys.jump && !jumpConsumed && player.grounded) {
        jumpConsumed = true;
        if (selectedCharacter === "mrNieves") chooseMrNievesInAirVideo();
        if (selectedCharacter === "mrsLevandoske") chooseMrsLevandoskeJumpVideo();
        if (selectedCharacter === "mrsTrittel") restartMrsTrittelJumpVideo();
        if (selectedCharacter === "mrsKoch") restartMrsKochJumpVideo();
        player.vy = currentJumpPower;
        player.grounded = false;
        player.state = "jumpPrep";
        player.jumpPrepUntil = now + 150;
        stopRunningAudio();
      }
      const previousPlayerY = player.y;
      const previousPlayerBottom = previousPlayerY + player.h;
      const previousVerticalVelocity = player.vy;
      player.vy += currentGravity * deltaScale;
      player.x += player.vx * deltaScale;
      player.y += previousVerticalVelocity * deltaScale + currentGravity * deltaScale * (deltaScale + 1) / 2;
      player.x = Math.max(0, player.x);
      const previousGroundPlatform = player.groundPlatform;
      player.grounded = false;
      player.groundPlatform = null;
      platforms.forEach(platform => {
        const spriteIndex = platform.sprite % platformSprites.length;
        const withinX = player.x + player.w > platform.x && player.x < platform.x + platform.w;
        if (!withinX) return;
        const footX = Math.max(platform.x, Math.min(platform.x + platform.w, player.x + player.w / 2));
        const surfaceY = getPlatformSurfaceY(platform, footX);
        const stayedOnPlatform = Boolean(platformCollisionProfiles[spriteIndex]) && wasGrounded && previousGroundPlatform === platform;
        const wasAbove = previousPlayerBottom <= surfaceY + (stayedOnPlatform ? 12 : 0);
        const hitTop = player.y + player.h >= surfaceY - (stayedOnPlatform ? 12 : 0);
        if (withinX && wasAbove && hitTop && player.vy >= 0) {
          player.y = surfaceY - player.h;
          player.vy = 0;
          player.grounded = true;
          player.groundPlatform = platform;
        }
      });
      if (player.grounded) {
        player.state = Math.abs(player.vx) > 0.2 ? "run" : "idle";
      } else if (player.state !== "jumpPrep" || now > player.jumpPrepUntil) {
        player.state = "leap";
      }
      if (!wasGrounded && player.grounded) {
        player.state = "idle";
      }
      coins.forEach(coin => {
        if (coin.taken) return;
        const dx = player.x + player.w / 2 - coin.x;
        if (Math.abs(dx) >= 40) return;
        const dy = player.y + player.h / 2 - coin.y;
        if (dx * dx + dy * dy < 1600) {
          coin.taken = true;
          score += 10;
          scoreNode.textContent = score;
          playGameplayCue(coinPickupAudio);
        }
      });
      updateLavaRocks(now, deltaScale);
      if (!lost) {
        const coltHitbox = getColtHazardHitbox();
        for (const rock of fallingLavaRocks) {
          if (lavaRockHitsRect(rock, coltHitbox)) {
            triggerColtDeath();
            break;
          }
        }
      }
      if (!lost && player.x + player.w > flag.x && player.y + player.h > flag.y && player.y < flag.y + 90) {
        beginFinishLanding(now);
      }
      if (!lost && !finishLandingPending && player.y > gameViewportHeight - 36) {
        triggerColtDeath();
      }
      cameraX = Math.max(0, player.x - 230);
      setTimeDisplay(remainingSeconds.toFixed(1));
      syncRunningAudio();
    } else if (lost) {
      stopRunningAudio();
      updateColtDeath(now);
      if (coltDeathHasFallen()) finishRunAfterDeath();
    }
    draw();
    animationId = requestAnimationFrame(update);
  };

  const setKey = (name, value) => {
    if (name !== "left" && name !== "right" && name !== "jump") return;
    const wasPressed = keys[name];
    if (name === "jump" && value && !wasPressed && player.grounded && !won && !lost) {
      playColtRunAudio();
      stopRunningAudio();
    }
    keys[name] = value;
    if (name === "jump" && !value) jumpConsumed = false;
  };
  const keyMap = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    ArrowUp: "jump",
    KeyW: "jump",
    Space: "jump"
  };
  const onKeyDown = event => {
    if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable='true']")) return;
    if (event.code === "KeyB") {
      event.preventDefault();
      setScreen({ name: "home" });
      return;
    }
    if (characterSelectOpen) return;
    playColtRunAudio();
    if (event.code === "Enter") {
      event.preventDefault();
      if (won) nextLevel();
      else if (lost) {
        if (pendingLeaderboardEntry && leaderboardPromptsEnabled) openLeaderboard();
        else resetLevel(false, false, Boolean(pendingLeaderboardEntry));
      }
      else syncGameStatus();
      return;
    }
    if (event.code === "KeyR") {
      event.preventDefault();
      if (pendingLeaderboardEntry && leaderboardPromptsEnabled) {
        openLeaderboard();
        return;
      }
      resetLevel(false, false, Boolean(pendingLeaderboardEntry));
      return;
    }
    const key = keyMap[event.code];
    if (!key) return;
    event.preventDefault();
    setKey(key, true);
  };
  const onKeyUp = event => {
    if (event.target instanceof HTMLElement && event.target.closest(".colt-run-volume")) return;
    const key = keyMap[event.code];
    if (!key) return;
    event.preventDefault();
    setKey(key, false);
  };
  const onButtonClick = event => {
    const button = event.target.closest("[data-colt-run]");
    if (!button) return;
    if (button.dataset.coltRun === "musicToggle") {
      toggleMusic();
      return;
    }
    if (button.dataset.coltRun === "difficulty") {
      setDifficultyMode(button.dataset.difficulty);
      return;
    }
    if (button.dataset.coltRun === "leaderboardMode") {
      activeLeaderboardMode = normalizeDifficultyMode(button.dataset.leaderboardMode);
      renderLeaderboardList();
      return;
    }
    if (button.dataset.coltRun === "characterSelect") {
      openCharacterSelect();
      return;
    }
    if (button.dataset.coltRun === "character") {
      setCharacter(button.dataset.character);
      return;
    }
    if (button.dataset.coltRun === "back") {
      leaveColtRun();
      return;
    }
    if (button.dataset.coltRun === "copyLink") {
      const shareUrl = coltRunShareUrl();
      const showCopied = () => {
        button.textContent = "Link Copied!";
        window.setTimeout(() => {
          if (button.isConnected) button.textContent = "Copy Game Link";
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(shareUrl).then(showCopied).catch(() => window.prompt("Copy this Colt Run link:", shareUrl));
      } else {
        window.prompt("Copy this Colt Run link:", shareUrl);
      }
      return;
    }
    playColtRunAudio();
    if (button.dataset.coltRun === "fullscreen") toggleFullscreen();
    if (button.dataset.coltRun === "leaderboard") openLeaderboard();
    if (button.dataset.coltRun === "leaderboardPrompts") toggleLeaderboardPrompts();
    if (button.dataset.coltRun === "closeLeaderboard") closeLeaderboard();
    if (button.dataset.coltRun === "restart") {
      if (pendingLeaderboardEntry && leaderboardPromptsEnabled) openLeaderboard();
      else resetLevel(false, false, Boolean(pendingLeaderboardEntry));
    }
    if (button.dataset.coltRun === "new") {
      if (won) nextLevel();
      else syncGameStatus();
    }
  };
  const onLeaderboardSubmit = event => {
    event.preventDefault();
    savePendingLeaderboardEntry(leaderboardNameInput ? leaderboardNameInput.value : "");
    canvas.focus({ preventScroll: true });
  };
  const isFullscreen = () => document.fullscreenElement === fullscreenTarget;
  const updateFullscreenButton = () => {
    fullscreenButtons.forEach(button => {
      button.textContent = isFullscreen() ? "Exit Fullscreen" : "⛶ Fullscreen";
    });
    if (isFullscreen()) canvas.focus({ preventScroll: true });
  };
  const toggleFullscreen = () => {
    if (!fullscreenTarget || !document.fullscreenEnabled) return;
    if (isFullscreen()) {
      document.exitFullscreen?.();
      return;
    }
    fullscreenTarget.requestFullscreen?.().then(() => {
      canvas.focus({ preventScroll: true });
      updateFullscreenButton();
    }).catch(() => {
      syncGameStatus();
    });
  };
  const bindTouchButton = button => {
    const key = button.dataset.coltKey;
    const down = event => {
      event.preventDefault();
      button.setPointerCapture?.(event.pointerId);
      setKey(key, true);
    };
    const up = event => {
      event.preventDefault();
      button.releasePointerCapture?.(event.pointerId);
      setKey(key, false);
    };
    button.addEventListener("pointerdown", down);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointerleave", up);
    button.addEventListener("pointercancel", up);
    return () => {
      button.removeEventListener("pointerdown", down);
      button.removeEventListener("pointerup", up);
      button.removeEventListener("pointerleave", up);
      button.removeEventListener("pointercancel", up);
    };
  };
  const bindTouchJoystick = joystick => {
    let activePointerId = null;
    const resetJoystick = () => {
      keys.left = false;
      keys.right = false;
      joystick.style.setProperty("--stick-x", "0px");
      joystick.style.setProperty("--stick-y", "0px");
      joystick.classList.remove("is-active");
    };
    const updateJoystick = event => {
      const rect = joystick.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const maxDistance = rect.width * 0.28;
      const rawX = event.clientX - centerX;
      const rawY = event.clientY - centerY;
      const distance = Math.hypot(rawX, rawY);
      const scale = distance > maxDistance ? maxDistance / distance : 1;
      const x = rawX * scale;
      const y = rawY * scale;
      const deadZone = rect.width * 0.12;
      joystick.style.setProperty("--stick-x", `${x}px`);
      joystick.style.setProperty("--stick-y", `${y}px`);
      keys.left = x < -deadZone;
      keys.right = x > deadZone;
    };
    const down = event => {
      event.preventDefault();
      activePointerId = event.pointerId;
      joystick.setPointerCapture?.(event.pointerId);
      joystick.classList.add("is-active");
      updateJoystick(event);
    };
    const move = event => {
      if (activePointerId !== event.pointerId) return;
      event.preventDefault();
      updateJoystick(event);
    };
    const up = event => {
      if (activePointerId !== event.pointerId) return;
      event.preventDefault();
      joystick.releasePointerCapture?.(event.pointerId);
      activePointerId = null;
      resetJoystick();
    };
    joystick.addEventListener("pointerdown", down);
    joystick.addEventListener("pointermove", move);
    joystick.addEventListener("pointerup", up);
    joystick.addEventListener("pointercancel", up);
    joystick.addEventListener("lostpointercapture", up);
    return () => {
      joystick.removeEventListener("pointerdown", down);
      joystick.removeEventListener("pointermove", move);
      joystick.removeEventListener("pointerup", up);
      joystick.removeEventListener("pointercancel", up);
      joystick.removeEventListener("lostpointercapture", up);
      resetJoystick();
    };
  };
  const touchCleanups = [
    ...Array.from(document.querySelectorAll("[data-colt-key]")).map(bindTouchButton),
    ...Array.from(document.querySelectorAll("[data-colt-joystick]")).map(bindTouchJoystick)
  ];
  const clearTouchKeys = () => {
    keys.left = false;
    keys.right = false;
    keys.jump = false;
    jumpConsumed = false;
    document.querySelectorAll("[data-colt-joystick]").forEach(joystick => {
      joystick.style.setProperty("--stick-x", "0px");
      joystick.style.setProperty("--stick-y", "0px");
      joystick.classList.remove("is-active");
    });
  };
  const gameplayVideos = [
    coinVideo,
    flagVideo,
    ...characterAnimationVideos,
    ...lavaRockVideoSpecials,
    ...animatedBackgroundVideos
  ];
  let documentHiddenAt = 0;
  const onVisibilityChange = () => {
    if (document.hidden) {
      documentHiddenAt = performance.now();
      gameplayVideos.forEach(video => {
        if (!video.paused) video.pause();
      });
      characterPlaybackKey = "";
      return;
    }
    if (
      documentHiddenAt &&
      !won &&
      !lost &&
      !characterSelectOpen &&
      (!leaderboardPanel || leaderboardPanel.hidden)
    ) {
      levelStart += performance.now() - documentHiddenAt;
    }
    documentHiddenAt = 0;
    lastSimulationFrameAt = 0;
    characterPlaybackKey = "";
    syncCharacterVideoPlayback(true);
  };

  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("blur", clearTouchKeys);
  document.addEventListener("fullscreenchange", updateFullscreenButton);
  app.addEventListener("click", onButtonClick);
  if (leaderboardForm) leaderboardForm.addEventListener("submit", onLeaderboardSubmit);
  updateDifficultyButtons();
  updateCharacterButtons();
  updateLeaderboardPromptToggle();
  ensureMediaSource(getColtIdleVideo());
  chooseMrNievesIdleVideo();
  ensureMediaSource(getMrsLevandoskeIdleVideo());
  scheduleMediaLoad(coinVideo, 1800);
  scheduleMediaLoad(flagVideo, 2600);
  scheduleMediaLoad(coinPickupAudio, 900);
  scheduleMediaLoad(getReadyAudio, 1200);
  scheduleMediaLoad(nextLevelAudio, 1500);
  resetLevel(true);
  openCharacterSelect();
  update();
  coltRunGame = {
    stop() {
      cancelAnimationFrame(animationId);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", clearTouchKeys);
      document.removeEventListener("fullscreenchange", updateFullscreenButton);
      app.removeEventListener("click", onButtonClick);
      if (leaderboardForm) leaderboardForm.removeEventListener("submit", onLeaderboardSubmit);
      if (musicVolumeSlider) {
        musicVolumeSlider.removeEventListener("input", onMusicVolumeInput);
        musicVolumeSlider.removeEventListener("pointerdown", onMusicVolumePointerDown);
      }
      touchCleanups.forEach(cleanup => cleanup());
      stagedMediaTimers.forEach(timer => window.clearTimeout(timer));
      stopRunningAudio();
      gameplayVideos.forEach(stopTrackingDecodedVideoFrames);
      inGameMusic.removeEventListener("ended", onInGameMusicEnded);
      [
        ambientAudio,
        inGameMusic,
        ...characterSelectMusicTracks,
        runningAudio,
        mrNievesRunningAudio,
        ...gameplayCueAudios,
        ...coltDeathAudios,
        ...coltCelebrationAudios,
        ...mrNievesDeathAudios,
        ...mrNievesCelebrationAudios,
        ...mrsLevandoskeCueAudios,
        ...mrsTrittelDeathAudios,
        ...mrsTrittelCelebrationAudios,
        ...mrsKochDeathAudios,
        ...mrsKochCelebrationAudios,
        coinVideo,
        flagVideo,
        ...coltIdleVideos,
        runVideo,
        leapVideo,
        coltCelebrationVideo,
        ...mrNievesIdleVideos,
        ...mrsLevandoskeIdleVideos,
        ...mrsTrittelIdleVideos,
        mrsTrittelRunVideo,
        ...mrsTrittelJumpVideos,
        mrsTrittelDeathVideo,
        ...mrsTrittelCelebrationVideos,
        ...mrsKochIdleVideos,
        mrsKochRunVideo,
        ...mrsKochJumpVideos,
        ...mrsKochDeathVideos,
        ...mrsKochCelebrationVideos,
        mrsLevandoskeRunVideo,
        ...mrsLevandoskeJumpVideos,
        mrsLevandoskeDeathVideo,
        ...mrsLevandoskeCelebrationVideos,
        mrNievesRunVideo,
        ...mrNievesInAirVideos,
        ...mrNievesCelebrationVideos,
        ...mrNievesDeathVideos,
        deathVideo,
        ...lavaRockVideoSpecials,
        ...animatedBackgroundVideos
      ].forEach(releaseMediaSource);
      mrNievesJumpImage.src = "";
      if (ambientAudioContext) ambientAudioContext.close().catch(() => {});
      if (isFullscreen()) document.exitFullscreen?.();
    }
  };
}

function renderPin() {
  return `
    ${pageHeader("Teacher PIN", "", true)}
    <section class="pin-card">
      <h2>Teacher Sign-In</h2>
      <p class="instruction">Enter your private server-protected recovery PIN.</p>
      <form id="pinForm" class="form-grid">
        <div class="field">
          <label for="pinInput">PIN</label>
          <input id="pinInput" type="password" inputmode="numeric" autocomplete="current-password" maxlength="12">
        </div>
        <p id="pinError" class="error"></p>
        <button class="primary-btn" type="submit">Enter Teacher Mode</button>
      </form>
    </section>
  `;
}

function renderGoogleClassroomPreview() {
  return `
    <section class="google-classroom-home-card">
      <div class="google-classroom-home-icon" aria-hidden="true"><img src="assets/google-classroom.svg?v=20260905-crimson1" alt=""></div>
      <div class="google-classroom-home-copy">
        <span class="feature-kicker">Class Assignments</span>
        <h2>Google Classroom</h2>
        <p>Open Google Classroom to view your classes, assignments, teacher feedback, and grades.</p>
      </div>
      <a class="primary-btn google-classroom-open-btn" href="${GOOGLE_CLASSROOM_URL}" target="_blank" rel="noopener noreferrer">Open Google Classroom</a>
    </section>
  `;
}

function renderClassroomPassPreview() {
  const activePass = classroomPassData.activePass;
  const buttonText = isTeacher()
    ? "Open Pass Log"
    : activePass
      ? "Return to Classroom"
      : isApprovedStudent()
        ? "Open Classroom Pass"
        : "Launchpad Login";
  return `
    <section class="classroom-pass-home-card ${activePass ? "has-active-pass" : ""}">
      <div class="classroom-pass-home-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <rect x="3" y="5" width="18" height="15" rx="3"></rect>
          <path d="M8 5V3h8v2"></path>
          <circle cx="9" cy="11" r="2"></circle>
          <path d="M6.5 16c.6-1.8 1.5-2.7 2.5-2.7s1.9.9 2.5 2.7M14 10h4M14 14h4"></path>
        </svg>
      </div>
      <div>
        <span class="feature-kicker">Leaving the Room</span>
        <h2>Classroom Pass</h2>
        <p>${activePass
          ? `You left for ${escapeHtml(activePass.destination)} at ${escapeHtml(formatClassroomPassTime(activePass.outAt))}.`
          : isApprovedStudent()
            ? "Use this pass whenever Mr. Nieves gives you permission to leave the classroom."
            : isTeacher()
              ? "See who is currently out and review student pass activity."
              : "Student login is required to use the Classroom Pass."}</p>
      </div>
      <button class="primary-btn" data-action="openClassroomPass">${buttonText}</button>
    </section>
  `;
}

function studentSubmissionFor(assignmentId) {
  if (replacingAssignmentId === assignmentId) return null;
  return submissions.find(item => item.assignmentId === assignmentId && item.studentEmail === authSession.email) || null;
}

function assignmentDueText(assignment) {
  if (!assignment.dueAt) return "No due date";
  return new Date(assignment.dueAt).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderOfficePreviewPayload(preview) {
  if (!preview) return `<div class="office-preview-message"><strong>Preview unavailable</strong><p>This file could not be displayed.</p></div>`;
  if (preview.kind === "docx") {
    const paragraphs = String(preview.text || "").split(/\n+/).filter(Boolean).slice(0, 1200);
    return `<article class="word-document-preview" aria-label="Preview of ${escapeHtml(preview.title || "Word document")}"><header><span>WORD DOCUMENT PREVIEW</span><strong>${escapeHtml(preview.title || "Document")}</strong></header><div>${paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join("") || "<p>No previewable text was found.</p>"}${preview.images && preview.images.length ? `<div class="office-preview-images">${preview.images.map(image => `<img src="${escapeHtml(image.src)}" alt="Embedded image from ${escapeHtml(preview.title || "document")}">`).join("")}</div>` : ""}</div></article>`;
  }
  if (preview.kind === "pptx") {
    return `<section class="powerpoint-document-preview" aria-label="Preview of ${escapeHtml(preview.title || "PowerPoint")}"><header><span>POWERPOINT PREVIEW</span><strong>${escapeHtml(preview.title || "Presentation")}</strong></header><div class="powerpoint-slide-list">${(preview.slides || []).map(slide => `<article class="powerpoint-slide"><span>Slide ${Number(slide.number) || 1}</span><div>${String(slide.text || "").split(/\n+/).filter(Boolean).map(line => `<p>${escapeHtml(line)}</p>`).join("")}</div></article>`).join("")}${preview.images && preview.images.length ? `<div class="office-preview-images">${preview.images.map(image => `<img src="${escapeHtml(image.src)}" alt="Embedded image from ${escapeHtml(preview.title || "presentation")}">`).join("")}</div>` : ""}</div></section>`;
  }
  return `<div class="office-preview-message"><strong>${escapeHtml(preview.title || "Preview unavailable")}</strong><p>${escapeHtml(preview.message || "Download this file to open it in the appropriate app.")}</p></div>`;
}

async function renderFaithfulDocxPreview(source, target, title) {
  if (!target) return;
  if (!window.docx || typeof window.docx.renderAsync !== "function") {
    throw new Error("The Word preview viewer did not load. Refresh the page and try again.");
  }
  const shell = document.createElement("article");
  shell.className = "faithful-docx-preview";
  shell.setAttribute("aria-label", `Full-page preview of ${title || "Word document"}`);
  const header = document.createElement("header");
  const label = document.createElement("span");
  label.textContent = "FULL WORD DOCUMENT PREVIEW";
  const name = document.createElement("strong");
  name.textContent = title || "Word document";
  header.append(label, name);
  const pages = document.createElement("div");
  pages.className = "faithful-docx-pages";
  shell.append(header, pages);
  target.replaceChildren(shell);
  await window.docx.renderAsync(source, pages, pages, {
    breakPages: true,
    experimental: true,
    ignoreHeight: false,
    ignoreWidth: false,
    ignoreFonts: false,
    // Word may save a last-rendered break directly beside a real page break.
    // Ignoring that saved layout marker prevents a duplicate blank preview page.
    ignoreLastRenderedPageBreak: true,
    renderHeaders: true,
    renderFooters: true,
    renderFootnotes: true,
    renderEndnotes: true,
    renderComments: false,
    useBase64URL: true
  });
  const revealCompletePages = () => {
    pages.querySelectorAll("section.docx").forEach(pageSection => {
      const completeHeight = pageSection.scrollHeight;
      if (completeHeight > pageSection.clientHeight + 1) pageSection.style.minHeight = `${completeHeight}px`;
    });
  };
  revealCompletePages();
  const wrapper = pages.querySelector(".docx-wrapper");
  const page = pages.querySelector("section.docx");
  if (wrapper && page) {
    const naturalWidth = page.offsetWidth;
    const fitPages = () => {
      const availableWidth = Math.max(280, pages.clientWidth - 36);
      wrapper.style.zoom = String(Math.min(1, availableWidth / naturalWidth));
    };
    fitPages();
    pages.querySelectorAll("img").forEach(image => image.addEventListener("load", () => {
      revealCompletePages();
      fitPages();
    }, { once: true }));
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(() => {
        if (!pages.isConnected) {
          observer.disconnect();
          return;
        }
        revealCompletePages();
        fitPages();
      });
      observer.observe(pages);
    }
  }
}

async function hydrateOfficeSubmissionPreviews() {
  const assignmentDocxTargets = [...document.querySelectorAll("[data-docx-assignment-preview]")];
  const docxTargets = [...document.querySelectorAll("[data-docx-submission-preview]")];
  const officeTargets = [...document.querySelectorAll("[data-office-submission-preview]")];
  await Promise.all(assignmentDocxTargets.map(async target => {
    if (target.dataset.loading === "true") return;
    target.dataset.loading = "true";
    try {
      const blob = await sharedBackend.loadAssignmentAttachment(target.dataset.docxAssignmentPreview);
      await renderFaithfulDocxPreview(blob, target, target.dataset.previewTitle || "Assignment document");
    } catch (error) {
      target.innerHTML = `<div class="office-preview-message"><strong>Preview unavailable</strong><p>${escapeHtml(error.message)}</p></div>`;
    }
  }));
  await Promise.all(docxTargets.map(async target => {
    if (target.dataset.loading === "true") return;
    target.dataset.loading = "true";
    try {
      const blob = await sharedBackend.loadSubmissionFile(target.dataset.docxSubmissionPreview);
      await renderFaithfulDocxPreview(blob, target, target.dataset.previewTitle || "Word document");
    } catch (error) {
      target.innerHTML = `<div class="office-preview-message"><strong>Preview unavailable</strong><p>${escapeHtml(error.message)}</p></div>`;
    }
  }));
  const targets = officeTargets;
  await Promise.all(targets.map(async target => {
    if (target.dataset.loading === "true") return;
    target.dataset.loading = "true";
    try {
      const preview = await sharedBackend.loadSubmissionPreview(target.dataset.officeSubmissionPreview);
      target.innerHTML = renderOfficePreviewPayload(preview);
    } catch (error) {
      target.innerHTML = `<div class="office-preview-message"><strong>Preview unavailable</strong><p>${escapeHtml(error.message)}</p></div>`;
    }
  }));
}

function renderSubmissionPreview(submission) {
  if (!submission) return `<div class="submission-preview-empty"><strong>No file selected</strong><span>Your preview will appear here before you submit.</span></div>`;
  if (submission.submissionType === "link") {
    let domain = "External project";
    try { domain = new URL(submission.projectUrl).hostname; } catch {}
    return `<div class="submission-link-preview"><span class="submission-link-icon" aria-hidden="true">↗</span><span class="feature-kicker">Linked Project</span><h3>${escapeHtml(submission.projectTitle || "Student Project")}</h3><p>${escapeHtml(domain)}</p><a class="primary-btn" href="${escapeHtml(submission.projectUrl)}" target="_blank" rel="noopener noreferrer">Open Project</a></div>`;
  }
  const src = `/api/submissions/${encodeURIComponent(submission.id)}/file?view=inline`;
  if ([".png", ".jpg", ".jpeg", ".webp"].includes(submission.extension)) {
    return `<img class="submission-preview-image" src="${src}" alt="Preview of ${escapeHtml(submission.originalName)}">`;
  }
  if (submission.extension === ".docx") {
    return `<div class="office-submission-preview faithful-docx-host" data-docx-submission-preview="${escapeHtml(submission.id)}" data-preview-title="${escapeHtml(submission.originalName)}"><div class="office-preview-message"><strong>Preparing full document previewâ€¦</strong><p>The file remains inside Classroom Launchpad.</p></div></div>`;
  }
  if ([".doc", ".ppt", ".pptx"].includes(submission.extension)) {
    return `<div class="office-submission-preview" data-office-submission-preview="${escapeHtml(submission.id)}"><div class="office-preview-message"><strong>Preparing document preview…</strong><p>The file remains inside Classroom Launchpad.</p></div></div>`;
  }
  return `<iframe class="submission-preview-frame" src="${src}" title="Preview of ${escapeHtml(submission.originalName)}"></iframe>`;
}

function renderStudentAssignmentCard(assignment) {
  const submission = studentSubmissionFor(assignment.id);
  const status = submission ? submission.status : "todo";
  const late = assignment.dueAt && Date.now() > Date.parse(assignment.dueAt) && !submission;
  return `
    <button class="student-assignment-card ${selectedAssignmentId === assignment.id ? "is-selected" : ""}" data-action="selectAssignment" data-id="${escapeHtml(assignment.id)}">
      <span class="assignment-card-status is-${escapeHtml(status)}">${submission ? (status === "returned" ? "Returned" : status === "reviewed" ? "Reviewed" : "Submitted") : late ? "Past Due" : "To Do"}</span>
      <strong>${escapeHtml(assignment.title)}</strong>
      <small>Due ${escapeHtml(assignmentDueText(assignment))}</small>
      <span class="assignment-grade-pill">${assignment.grades.length ? `Grade ${escapeHtml(assignment.grades.join(", "))}` : "All Grades"}</span>
    </button>
  `;
}

function renderAssignmentAttachment(assignment) {
  if (!assignment || !assignment.attachmentOriginalName) return "";
  const previewable = [".pdf", ".png", ".jpg", ".jpeg", ".webp", ".txt"].includes(assignment.attachmentExtension);
  const fileUrl = `/api/assignments/${encodeURIComponent(assignment.id)}/attachment`;
  const documentPreview = assignment.attachmentExtension === ".docx" ? `
    <section class="assignment-document-preview faithful-docx-host" data-docx-assignment-preview="${escapeHtml(assignment.id)}" data-preview-title="${escapeHtml(assignment.attachmentOriginalName)}" aria-live="polite">
      <div class="office-preview-message"><strong>Preparing full assignment preview…</strong><p>The file remains inside Classroom Launchpad.</p></div>
    </section>
  ` : "";
  return `
    <section class="student-assignment-attachment">
      <span class="assignment-attachment-icon" aria-hidden="true">▤</span>
      <span><span class="feature-kicker">File from Mr. Nieves</span><strong>${escapeHtml(assignment.attachmentOriginalName)}</strong><small>${formatFileSize(assignment.attachmentSize)}${[".doc", ".docx"].includes(assignment.attachmentExtension) ? " • Microsoft Word" : [".ppt", ".pptx"].includes(assignment.attachmentExtension) ? " • Microsoft PowerPoint" : ""}</small></span>
      <div class="actions">${previewable ? `<a class="outline-btn" href="${fileUrl}?view=inline" target="_blank" rel="noopener">Preview</a>` : ""}<a class="primary-btn" href="${fileUrl}">Download File</a></div>
    </section>
    ${documentPreview}
  `;
}

function studentAssignmentViewFor(assignment, submission = studentSubmissionFor(assignment.id)) {
  if (!submission) return "todo";
  return submission.status === "returned" ? "returned" : "submitted";
}

function renderAssignmentsPage() {
  if (!isApprovedStudent()) return `${pageHeader("Assignments & Submissions", "Student login is required.", true)}${renderLogin()}`;
  const assignmentCounts = assignments.reduce((counts, assignment) => {
    counts[studentAssignmentViewFor(assignment)] += 1;
    return counts;
  }, { todo: 0, submitted: 0, returned: 0 });
  const filtered = assignments.filter(assignment => studentAssignmentViewFor(assignment) === assignmentView);
  const selected = assignments.find(item => item.id === selectedAssignmentId)
    && filtered.some(item => item.id === selectedAssignmentId)
      ? assignments.find(item => item.id === selectedAssignmentId)
      : (filtered[0] || null);
  selectedAssignmentId = selected ? selected.id : "";
  const submission = selected ? studentSubmissionFor(selected.id) : null;
  return `
    ${pageHeader("Assignments & Submissions", "Upload and review your class work.", true)}
    <section class="student-submission-identity" aria-label="Current student">
      <span class="student-submission-identity-icon" aria-hidden="true">${escapeHtml((authSession.name || "S").charAt(0))}</span>
      <span><small>Submitting as</small><strong>${escapeHtml(authSession.name || "Student")}</strong><em>Grade ${escapeHtml(authSession.grade || "Not assigned")}</em></span>
    </section>
    <section class="student-assignments-shell">
      <aside class="student-assignment-sidebar">
        <div class="assignment-view-tabs" role="tablist" aria-label="Assignment status">
          ${[["todo", "To Do"], ["submitted", "Submitted"], ["returned", "Returned"]].map(([id, label]) => `
            <button data-action="assignmentView" data-view="${id}" class="${assignmentView === id ? "is-active" : ""}" role="tab" aria-selected="${assignmentView === id}" aria-label="${label}, ${assignmentCounts[id]} ${assignmentCounts[id] === 1 ? "assignment" : "assignments"}">
              <span>${label}</span><span class="assignment-tab-count" aria-hidden="true">${assignmentCounts[id]}</span>
            </button>
          `).join("")}
        </div>
        <div class="student-assignment-list">
          ${filtered.length ? filtered.map(renderStudentAssignmentCard).join("") : `<div class="assignment-list-empty">Nothing is in this section right now.</div>`}
        </div>
      </aside>
      <main class="student-submission-workspace">
        ${selected ? `
          <header class="student-assignment-heading">
            <div><span class="feature-kicker">${submission ? "Submission Details" : "Assignment"}</span><h2>${escapeHtml(selected.title)}</h2></div>
            <span class="assignment-due-badge">Due ${escapeHtml(assignmentDueText(selected))}</span>
          </header>
          <div class="assignment-instructions">${escapeHtml(selected.instructions || "Complete the assigned work and submit your file below.").replace(/\n/g, "<br>")}</div>
          ${renderAssignmentAttachment(selected)}
          ${submission ? `
            <section class="student-submission-receipt">
              <div class="submission-file-heading">
                <div><strong>${escapeHtml(submission.submissionType === "link" ? submission.projectTitle : submission.originalName)}</strong><span>${submission.submissionType === "link" ? "External project link" : formatFileSize(submission.size)} • Submitted ${escapeHtml(formatShortDate(submission.submittedAt))}</span></div>
                ${submission.submissionType === "link"
                  ? `<a class="outline-btn" href="${escapeHtml(submission.projectUrl)}" target="_blank" rel="noopener noreferrer">Open Project</a>`
                  : `<a class="outline-btn" href="/api/submissions/${encodeURIComponent(submission.id)}/file" download>Download</a>`}
              </div>
              <div class="submission-preview-box">${renderSubmissionPreview(submission)}</div>
              ${submission.note ? `<p class="submission-note"><strong>Your note:</strong> ${escapeHtml(submission.note)}</p>` : ""}
              ${submission.feedback ? `<div class="teacher-feedback-box"><span class="feature-kicker">Feedback from Mr. Nieves</span><p>${escapeHtml(submission.feedback)}</p></div>` : ""}
              ${selected.allowResubmissions && selected.status === "open" ? `<button class="primary-btn" data-action="replaceSubmission">Replace Submission</button>` : ""}
            </section>
          ` : `
            <div class="submission-method-tabs" role="tablist" aria-label="Submission method">
              <button type="button" data-action="submissionMethod" data-method="file" class="${submissionMethod === "file" ? "is-active" : ""}">Upload a File</button>
              <button type="button" data-action="submissionMethod" data-method="link" class="${submissionMethod === "link" ? "is-active" : ""}">Submit a Project Link</button>
            </div>
            ${submissionMethod === "file" ? `<form id="studentSubmissionForm" class="student-upload-form" data-assignment-id="${escapeHtml(selected.id)}">
              <label class="student-upload-drop" for="studentSubmissionFile">
                <span class="upload-icon" aria-hidden="true">⇧</span>
                <strong>Drop your file here</strong>
                <span>or choose a file from your device</span>
                <span class="outline-btn">Choose File</span>
                <input id="studentSubmissionFile" type="file" accept="${escapeHtml(selected.acceptedTypes.join(","))}" required>
              </label>
              <div class="selected-upload-file-row">
                <div id="selectedSubmissionFile" class="selected-upload-file" aria-live="polite">No file selected</div>
                <button id="removeStudentSubmissionFile" class="outline-btn remove-selected-upload" type="button" hidden>Remove File</button>
              </div>
              <section id="studentPreSubmitPreview" class="pre-submit-preview" hidden aria-live="polite"></section>
              <label class="field"><span>Optional note</span><textarea id="studentSubmissionNote" maxlength="500" placeholder="Add a short note for Mr. Nieves"></textarea></label>
              <div class="student-submit-footer">
                <p>Your name and grade are added automatically. Maximum file size: ${selected.maxFileSizeMb} MB.</p>
                <div class="actions">
                  ${replacingAssignmentId === selected.id ? `<button class="outline-btn" type="button" data-action="cancelReplacement">Cancel</button>` : ""}
                  <button class="primary-btn" type="submit">Submit to Mr. Nieves</button>
                </div>
              </div>
              <p id="studentSubmissionMessage" class="request-message" aria-live="polite"></p>
            </form>` : `<form id="studentLinkSubmissionForm" class="student-upload-form student-link-form" data-assignment-id="${escapeHtml(selected.id)}">
              <div class="submission-link-help"><strong>Submit work created on another website</strong><p>Paste the share link from Canva, Prezi, Google, Scratch, or another website approved by Mr. Nieves. Make sure your teacher has permission to view it.</p></div>
              <label class="field"><span>Project title</span><input id="studentProjectTitle" maxlength="180" placeholder="Example: My Ecosystem Presentation" required></label>
              <label class="field"><span>Project share link</span><input id="studentProjectUrl" type="url" inputmode="url" placeholder="https://…" required></label>
              <label class="field"><span>Optional note</span><textarea id="studentProjectNote" maxlength="500" placeholder="Add a short note for Mr. Nieves"></textarea></label>
              <div class="student-submit-footer"><p>Your name and grade are added automatically.</p><div class="actions">${replacingAssignmentId === selected.id ? `<button class="outline-btn" type="button" data-action="cancelReplacement">Cancel</button>` : ""}<button class="primary-btn" type="submit">Submit Link to Mr. Nieves</button></div></div>
              <p id="studentLinkSubmissionMessage" class="request-message" aria-live="polite"></p>
            </form>`}
          `}
        ` : `<div class="assignment-list-empty"><h2>No assignments yet</h2><p>New assignments will appear here when Mr. Nieves posts them.</p></div>`}
      </main>
    </section>
  `;
}

function renderClassroomPassPage() {
  if (!isApprovedStudent()) return `${pageHeader("Classroom Pass", "Student login is required.", true)}${renderLogin()}`;
  const active = classroomPassData.activePass;
  const config = classroomPassData.config;
  const available = classroomPassData.canStart;
  const availabilityMessage = !config.enabled
    ? "Classroom Pass is not available right now. Please ask Mr. Nieves."
    : available
      ? "Available — choose where you are going after receiving permission."
      : "A Classroom Pass is currently in use. Please wait until it becomes available.";
  const recent = classroomPassData.passes.filter(pass => pass.status !== "out").slice(0, 3);
  return `
    ${pageHeader("Classroom Pass", "Quickly sign out and return without interrupting class.", true)}
    <section class="classroom-pass-student-shell">
      <section class="classroom-pass-student-identity" aria-label="Current student">
        <span class="classroom-pass-avatar" aria-hidden="true">${escapeHtml((authSession.name || "S").charAt(0))}</span>
        <span><small>Using this pass as</small><strong>${escapeHtml(authSession.name || "Student")}</strong><em>Grade ${escapeHtml(authSession.grade || "Not assigned")}</em></span>
      </section>
      ${active ? `
        <section class="classroom-pass-active-student" aria-live="polite">
          <span class="feature-kicker">Currently Signed Out</span>
          <div class="classroom-pass-active-icon" aria-hidden="true">→</div>
          <h2>${escapeHtml(active.destination)}</h2>
          <p>You left the classroom at <strong>${escapeHtml(formatClassroomPassTime(active.outAt))}</strong>.</p>
          <div class="classroom-pass-student-timer">
            <span>Time out of the room</span>
            <strong data-pass-start="${escapeHtml(active.outAt)}">${escapeHtml(classroomPassDuration(active.outAt))}</strong>
          </div>
          <button class="primary-btn classroom-pass-return-button" data-action="returnClassroomPass">Return to Classroom</button>
          <p class="classroom-pass-reminder">Press this button as soon as you return.</p>
        </section>
      ` : `
        <section class="classroom-pass-start-card">
          <div class="classroom-pass-availability ${available ? "is-available" : "is-unavailable"}">
            <span aria-hidden="true">${available ? "✓" : "•"}</span>
            <strong>${escapeHtml(availabilityMessage)}</strong>
          </div>
          <div class="classroom-pass-permission-note">
            <strong>Ask Mr. Nieves first.</strong>
            <span>Then choose your destination and start the pass.</span>
          </div>
          <fieldset class="classroom-pass-destinations" ${available ? "" : "disabled"}>
            <legend>Where are you going?</legend>
            ${classroomPassData.destinations.map(destination => `
              <button type="button" class="classroom-pass-destination ${classroomPassDestination === destination ? "is-selected" : ""}" data-action="selectClassroomPassDestination" data-destination="${escapeHtml(destination)}" aria-pressed="${classroomPassDestination === destination}">
                <span aria-hidden="true">${destination === "Restroom" ? "R" : destination === "Water" ? "W" : destination === "Office" ? "O" : destination === "Nurse" ? "N" : destination === "Teacher Errand" ? "T" : "✓"}</span>
                ${escapeHtml(destination)}
              </button>
            `).join("")}
          </fieldset>
          <button class="primary-btn classroom-pass-start-button" data-action="startClassroomPass" ${available && classroomPassDestination ? "" : "disabled"}>Leave Classroom</button>
        </section>
      `}
      ${classroomPassMessage ? `<p class="classroom-pass-message" role="status">${escapeHtml(classroomPassMessage)}</p>` : ""}
      ${recent.length ? `
        <section class="classroom-pass-student-recent">
          <h3>Your Recent Passes</h3>
          ${recent.map(pass => `<div><span><strong>${escapeHtml(pass.destination)}</strong><small>${escapeHtml(formatClassroomPassDate(pass.outAt))} at ${escapeHtml(formatClassroomPassTime(pass.outAt))}</small></span><em>${escapeHtml(classroomPassDuration(pass.outAt, pass.returnedAt))}</em></div>`).join("")}
        </section>
      ` : ""}
    </section>
  `;
}

function renderLogin() {
  return `
    ${pageHeader("Launchpad Login", "Use your approved school email and Classroom Launchpad password.", true)}
    <section class="auth-card student-auth-card">
      <span class="feature-kicker">Protected Student Access</span>
      <h2>Classroom Launchpad Account</h2>
      <p>Your first login requires a one-time activation code from Mr. Nieves. You may use your school Google password for Classroom Launchpad.</p>
      <div class="student-auth-grid">
        <form id="studentLoginForm" class="form-grid auth-form-panel">
          <h3>Log In</h3>
          <div class="field">
            <label for="studentLoginEmail">School email</label>
            <input id="studentLoginEmail" type="email" autocomplete="username" placeholder="student@${escapeHtml(authConfig.studentEmailDomain)}">
          </div>
          <div class="field">
            <label for="studentLoginPassword">Classroom Launchpad password</label>
            <input id="studentLoginPassword" type="password" autocomplete="current-password">
          </div>
          <label class="password-visibility-control" for="showStudentLoginPassword">
            <input id="showStudentLoginPassword" type="checkbox" data-password-visibility data-password-targets="studentLoginPassword" aria-controls="studentLoginPassword">
            <span>Show password</span>
          </label>
          <button class="primary-btn" type="submit">Log In</button>
          <div class="student-password-reset-entry">
            <button class="outline-btn" type="button" data-action="showStudentPasswordReset">Create a New Password</button>
            <small>Signed in already? Open Your Account to change your password anytime without a code. A reset code is only needed if you are fully signed out.</small>
          </div>
        </form>
        <form id="studentRegisterForm" class="form-grid auth-form-panel">
          <h3 id="studentRegisterHeading">First Login</h3>
          <div id="studentPasswordResetHint" class="student-password-reset-hint" hidden>
            <strong>Create a new password</strong>
            <span>Enter the one-time reset code from Mr. Nieves. Your saved name and grade will stay the same.</span>
            <button class="text-btn" type="button" data-action="showStudentFirstLogin">Use First Login Instead</button>
          </div>
          <div class="field">
            <label for="studentRegisterEmail">Approved school email</label>
            <input id="studentRegisterEmail" type="email" autocomplete="username" placeholder="student@${escapeHtml(authConfig.studentEmailDomain)}">
          </div>
          <div class="field">
            <label id="studentActivationCodeLabel" for="studentActivationCode">One-time activation code</label>
            <input id="studentActivationCode" autocomplete="one-time-code" maxlength="14">
          </div>
          <div id="studentRegisterNameField" class="field">
            <label for="studentRegisterName">First and last name</label>
            <input id="studentRegisterName" autocomplete="name" maxlength="80">
          </div>
          <div id="studentRegisterGradeField" class="field">
            <label for="studentRegisterGrade">Grade</label>
            <input id="studentRegisterGrade" autocomplete="off" maxlength="12">
          </div>
          <div class="field">
            <label for="studentRegisterPassword">Create password</label>
            <input id="studentRegisterPassword" type="password" autocomplete="new-password" minlength="8">
            <small>Use at least 8 characters. You may use your school Google password.</small>
          </div>
          <div class="field">
            <label for="studentRegisterPasswordConfirm">Confirm password</label>
            <input id="studentRegisterPasswordConfirm" type="password" autocomplete="new-password" minlength="8">
          </div>
          <label class="password-visibility-control" for="showStudentRegisterPasswords">
            <input id="showStudentRegisterPasswords" type="checkbox" data-password-visibility data-password-targets="studentRegisterPassword studentRegisterPasswordConfirm" aria-controls="studentRegisterPassword studentRegisterPasswordConfirm">
            <span>Show passwords</span>
          </label>
          <button id="studentRegisterSubmit" class="primary-btn" type="submit">Create Account</button>
        </form>
      </div>
      <p id="authStatus" class="request-message ${authMessage ? "error" : ""}" aria-live="polite">${escapeHtml(authMessage)}</p>
    </section>
  `;
}

function renderAccount() {
  return `
    ${pageHeader("Your Account", "", true)}
    <section class="auth-card student-account-card">
      <span class="feature-kicker">Signed In</span>
      <h2>${escapeHtml(authSession.name || "Student")}</h2>
      <p>${escapeHtml(authSession.email || "")}</p>
      <div class="account-actions">
        <button class="primary-btn" data-action="openMessages">Open Private Messages${unreadDirectMessageCount() ? ` (${unreadDirectMessageCount()} new)` : ""}</button>
        <button class="outline-btn" data-action="logout">Log Out</button>
      </div>
      ${renderForumProfileEditor()}
      <section class="student-password-settings" aria-labelledby="changePasswordHeading">
        <span class="feature-kicker">Account Security</span>
        <h3 id="changePasswordHeading">Change Password</h3>
        <p>Because you are signed in, you can create a new password whenever you want. No activation code or old password is needed.</p>
        <form id="studentChangePasswordForm" class="form-grid">
          <div class="student-new-password-grid">
            <div class="field">
              <label for="studentNewPassword">New password</label>
              <input id="studentNewPassword" type="password" autocomplete="new-password" minlength="8" required>
              <small>Use at least 8 characters. You may use your school Google password.</small>
            </div>
            <div class="field">
              <label for="studentNewPasswordConfirm">Confirm new password</label>
              <input id="studentNewPasswordConfirm" type="password" autocomplete="new-password" minlength="8" required>
            </div>
          </div>
          <label class="password-visibility-control" for="showStudentChangePasswords">
            <input id="showStudentChangePasswords" type="checkbox" data-password-visibility data-password-targets="studentNewPassword studentNewPasswordConfirm" aria-controls="studentNewPassword studentNewPasswordConfirm">
            <span>Show passwords</span>
          </label>
          <button class="primary-btn student-change-password-button" type="submit">Update Password</button>
          <p id="studentChangePasswordStatus" class="request-message" aria-live="polite">${escapeHtml(accountPasswordMessage)}</p>
        </form>
      </section>
    </section>
  `;
}
function formatDirectMessageTime(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  return date.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function directMessageConversation(studentEmail) {
  const email = String(studentEmail || "").toLowerCase();
  return directMessages.filter(message => message.studentEmail === email);
}

function newestUnreadDirectMessage() {
  return directMessages.filter(message => isTeacher()
    ? message.senderRole === "student" && !message.readByTeacher && approvedStudents.some(student => student.email === message.studentEmail)
    : message.senderRole === "teacher" && !message.readByStudent && message.studentEmail === String(authSession.email || "").toLowerCase()
  ).sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0))[0];
}

function revealDirectMessage(messageId) {
  if (!messageId) return;
  const message = [...document.querySelectorAll("[data-direct-message-id]")].find(item => item.dataset.directMessageId === messageId);
  if (!message) return;
  message.scrollIntoView({ block: "center", behavior: "instant" });
  message.focus({ preventScroll: true });
}

function renderDirectMessageThread(studentEmail, studentName = "Student") {
  const conversation = directMessageConversation(studentEmail);
  return `
    <section class="direct-message-thread" aria-label="Private conversation with ${escapeHtml(studentName)}">
      <div class="direct-message-privacy">
        <strong>Private conversation</strong>
        <span>Only Mr. Nieves and ${escapeHtml(studentName)} can view these messages.</span>
      </div>
      <div class="direct-message-history" aria-live="polite">
        ${conversation.length ? conversation.map(message => {
          const own = (isTeacher() && message.senderRole === "teacher") || (!isTeacher() && message.senderRole === "student");
          return `
            <article class="direct-message-bubble ${own ? "is-own" : "is-other"}" data-direct-message-id="${escapeHtml(message.id)}" tabindex="-1">
              <strong>${escapeHtml(message.senderRole === "teacher" ? "Mr. Nieves" : formatStudentFirstLast(message.studentName))}</strong>
              <p>${escapeHtml(message.message)}</p>
              <time datetime="${escapeHtml(message.createdAt)}">${escapeHtml(formatDirectMessageTime(message.createdAt))}</time>
            </article>
          `;
        }).join("") : '<div class="empty-card"><p>No messages yet. Start the private conversation below.</p></div>'}
      </div>
      <form id="directMessageForm" class="direct-message-composer" data-student-email="${escapeHtml(studentEmail)}">
        <label for="directMessageText">${isTeacher() ? `Message ${escapeHtml(studentName)}` : "Reply to Mr. Nieves"}</label>
        <textarea id="directMessageText" maxlength="1000" rows="4" placeholder="Type a private message…" required>${isTeacher() ? escapeHtml(teacherMessageDrafts.get(studentEmail) || "") : ""}</textarea>
        <div>
          <small>Only you and ${isTeacher() ? escapeHtml(studentName) : "Mr. Nieves"} can see this conversation.</small>
          <button class="primary-btn" type="submit">Send Message</button>
        </div>
        <p id="directMessageStatus" class="request-message" aria-live="polite">${escapeHtml(directMessageStatus)}</p>
      </form>
    </section>
  `;
}

function renderStudentMessages() {
  if (!isApprovedStudent()) return `${pageHeader("Private Messages", "Student login is required.", true)}${renderLogin()}`;
  return `
    ${pageHeader("Private Messages", "Message Mr. Nieves directly.", true)}
    <section class="auth-card direct-message-page">
      <span class="feature-kicker">Teacher & Student</span>
      <h2>Your Conversation with Mr. Nieves</h2>
      ${renderDirectMessageThread(authSession.email, formatStudentFirstLast(authSession.name || "Student"))}
    </section>
  `;
}

function teacherInboxRows() {
  const byStudent = new Map();
  for (const message of directMessages) {
    const key = String(message.studentEmail || "").toLowerCase();
    const row = byStudent.get(key) || { latest: null, unread: 0, count: 0 };
    row.count++;
    if (message.senderRole === "student" && !message.readByTeacher) row.unread++;
    if (!row.latest || (Date.parse(message.createdAt) || 0) >= (Date.parse(row.latest.createdAt) || 0)) row.latest = message;
    byStudent.set(key, row);
  }
  return approvedStudents.map(student => {
    const messages = byStudent.get(String(student.email).toLowerCase()) || { latest: null, unread: 0, count: 0 };
    return { ...student, ...messages, messageDisplayName: formatStudentFirstLast(student.name || student.email),
      needsReply: messages.latest?.senderRole === "student" && !messages.latest.noReplyNeeded };
  });
}

function renderDashboardMessages() {
  const rows = teacherInboxRows();
  const query = teacherMessageSearch.trim().toLowerCase();
  const modes = [
    ["messaged", "Conversations", rows.filter(s => s.count).length],
    ["unread", "Unread", rows.filter(s => s.unread).length],
    ["needs-reply", "Needs Reply", rows.filter(s => s.needsReply).length],
    ["all", "All Students", rows.length]
  ];
  const students = rows.filter(student => teacherMessageGrade === "all" || studentGradeNumber(student) === teacherMessageGrade)
    .filter(student => teacherMessageHistoryFilter === "all" || (teacherMessageHistoryFilter === "unread" ? student.unread : teacherMessageHistoryFilter === "needs-reply" ? student.needsReply : student.count))
    .filter(student => !query || [student.name, student.email].some(value => String(value || "").toLowerCase().includes(query)))
    .sort((a,b) => teacherMessageHistoryFilter === "all"
      ? a.messageDisplayName.localeCompare(b.messageDisplayName, undefined, { sensitivity: "base" })
      : Number(!!b.unread)-Number(!!a.unread) || (Date.parse(b.latest?.createdAt)||0)-(Date.parse(a.latest?.createdAt)||0) || a.messageDisplayName.localeCompare(b.messageDisplayName));
  const pageSize = 8;
  const pageCount = Math.max(1, Math.ceil(students.length/pageSize));
  teacherMessagePage = Math.max(0, Math.min(teacherMessagePage, pageCount-1));
  const visible = students.slice(teacherMessagePage*pageSize, (teacherMessagePage+1)*pageSize);
  // Keep an opened conversation visible after it is marked read or filters change.
  const selected = rows.find(student => student.email === selectedMessageStudentEmail);
  const status = student => student.unread ? `${student.unread} unread` : student.needsReply ? "Needs reply" : student.latest?.noReplyNeeded ? "No reply needed" : student.count ? "Replied" : "No messages";
  return `
    <section class="teacher-message-center inbox-organized">
      <header class="inbox-toolbar">
        <div><span class="feature-kicker">Private Inbox</span><h3>Stay on top of student messages</h3>
        <p>Unread conversations come first. Mark a conversation “No reply needed” when there is nothing to answer.</p></div>
        <nav class="inbox-views" aria-label="Message views">
          ${modes.map(([id,label,count]) => `<button type="button" data-action="messageHistoryFilter" data-filter="${id}" aria-pressed="${teacherMessageHistoryFilter===id}" class="${teacherMessageHistoryFilter===id ? "is-active" : ""}">${label}<span>${count}</span></button>`).join("")}
        </nav>
      </header>
      <div class="teacher-message-roster" aria-label="Student conversations">
        <div class="inbox-filters">
          <label for="teacherMessageSearch">Find a student<input id="teacherMessageSearch" type="search" value="${escapeHtml(teacherMessageSearch)}" placeholder="Search name or email…" autocomplete="off"></label>
          <label for="teacherMessageGrade">Grade<select id="teacherMessageGrade"><option value="all">All grades</option>${["4","5","6","7"].map(g=>`<option value="${g}" ${teacherMessageGrade===g?"selected":""}>Grade ${g}</option>`).join("")}</select></label>
        </div>
        <p class="inbox-list-summary" role="status">${students.length ? `${teacherMessagePage*pageSize+1}–${Math.min((teacherMessagePage+1)*pageSize,students.length)} of ${students.length}` : "No matches"} · ${teacherMessageHistoryFilter==="all" ? "A–Z" : "Unread first, then newest"}</p>
        <div class="teacher-message-student-list">
          ${visible.map(student => `
            <button type="button" class="teacher-message-student inbox-row ${student.unread?"has-unread":""} ${student.email===selectedMessageStudentEmail?"is-active":""}" data-action="selectMessageStudent" data-email="${escapeHtml(student.email)}" aria-pressed="${student.email===selectedMessageStudentEmail}">
              <span class="inbox-initials">${escapeHtml(forumInitials(student.messageDisplayName))}</span>
              <span class="inbox-row-content"><strong>${escapeHtml(student.messageDisplayName)}</strong>
                <span class="inbox-row-meta">Grade ${escapeHtml(student.grade || "—")} ${student.latest ? `· ${escapeHtml(formatDirectMessageTime(student.latest.createdAt))}` : ""}</span>
                <span class="inbox-snippet">${student.latest ? `${student.latest.senderRole==="teacher"?"You: ":""}${escapeHtml(String(student.latest.message || "").slice(0,110))}` : "Start a private conversation"}</span>
                <span class="inbox-state ${student.unread?"is-unread":student.needsReply?"needs-reply":""}">${status(student)}</span>
              </span>
            </button>`).join("") || `<div class="empty-card"><strong>${teacherMessageHistoryFilter==="unread"?"You're all caught up!":"No conversations here"}</strong><p>Try another view, grade, or student name.</p></div>`}
        </div>
        <nav class="inbox-pagination" aria-label="Conversation pages">
          <button type="button" class="outline-btn" data-action="messagePage" data-page="-1" ${teacherMessagePage===0?"disabled":""}>Previous</button>
          <span>Page ${teacherMessagePage+1} of ${pageCount}</span>
          <button type="button" class="outline-btn" data-action="messagePage" data-page="1" ${teacherMessagePage>=pageCount-1?"disabled":""}>Next</button>
        </nav>
      </div>
      <div class="teacher-message-conversation">
        ${selected ? `<div class="teacher-message-heading"><div><span class="feature-kicker">Private conversation</span><h3>${escapeHtml(selected.messageDisplayName)}</h3><p>Grade ${escapeHtml(selected.grade || "—")} · ${selected.count} messages</p></div><button type="button" class="outline-btn teacher-message-close" data-action="clearMessageStudent">Close</button></div>
          <div class="inbox-thread-tools"><span>${status(selected)}</span><div class="inbox-thread-actions">${selected.latest?.senderRole === "student" ? `<button type="button" class="outline-btn" data-action="messageReplyStatus" data-email="${escapeHtml(selected.email)}" data-message-id="${escapeHtml(selected.latest.id)}" data-resolved="${!selected.latest.noReplyNeeded}">${selected.latest.noReplyNeeded ? "Mark as needs reply" : "No reply needed"}</button>` : ""}<button type="button" class="outline-btn" data-action="messageLatest">Jump to latest ↓</button></div></div>
          ${renderDirectMessageThread(selected.email,selected.messageDisplayName)}
        ` : `<div class="teacher-message-empty"><span class="inbox-empty-icon" aria-hidden="true">✉</span><h3>Your conversations, in one place</h3><p>Choose a conversation to read and reply.</p><p>Use <strong>Unread</strong> for new messages, <strong>Needs Reply</strong> for follow-ups, or <strong>All Students</strong> to start a conversation.</p><small>Opening a conversation marks its messages as read. Messages are not deleted when you change views.</small></div>`}
      </div>
    </section>
  `;
}
function renderApprovedStudentManager() {
  const studentQuery = dashboardStudentSearch.trim().toLowerCase();
  const visibleStudents = approvedStudents.filter(student => {
    if (!studentQuery) return true;
    const status = student.registered
      ? "registered reset password"
      : student.activationReady
        ? "waiting for first login new code"
        : "needs activation code new code";
    return [student.name, student.email, student.grade, status]
      .some(value => String(value || "").toLowerCase().includes(studentQuery));
  });
  return `
    <section class="form-card approved-student-manager">
      <div>
        <span class="feature-kicker">Private Access List</span>
        <h2>Approved Student Emails</h2>
        <p class="instruction">Paste one or more @${escapeHtml(authConfig.studentEmailDomain)} addresses. New students receive one-time activation codes for their first login.</p>
      </div>
      <form id="approvedStudentImportForm" class="form-grid">
        <div class="field">
          <label for="approvedStudentEmails">Student emails</label>
          <textarea id="approvedStudentEmails" rows="6" placeholder="student@${escapeHtml(authConfig.studentEmailDomain)}"></textarea>
        </div>
        <button class="primary-btn" type="submit">Add Approved Emails</button>
        <div class="roster-import-panel">
          <div>
            <strong>Add names and grades</strong>
            <small>Choose a private roster CSV with Student Name, School Email, and Grade columns. An optional Activation Code column can assign first-login codes to new students. Existing activation codes and passwords will not change.</small>
          </div>
          <label class="outline-btn roster-file-button">
            Import Private Roster
            <input id="approvedStudentRosterFile" type="file" accept=".csv,text/csv">
          </label>
        </div>
        <div class="roster-import-panel bulk-password-reset-panel">
          <div>
            <strong>Reset a class password list</strong>
            <small>Choose a prepared CSV or text file containing School Email and Password columns. Each row can use a different password. Launchpad updates only the exact activated accounts listed in the file, so separate class sections do not need to be stored in Launchpad.</small>
          </div>
          <label class="primary-btn roster-file-button">
            Choose Class List and Reset Passwords
            <input id="bulkStudentPasswordFile" type="file" accept=".csv,.txt,text/csv,text/plain">
          </label>
          <p class="request-message${bulkPasswordResetResult && bulkPasswordResetResult.error ? " error" : ""}" aria-live="polite">
            ${bulkPasswordResetResult ? escapeHtml(bulkPasswordResetResult.message || "") : "Passwords are processed securely and are not saved in the page or source code."}
          </p>
          ${bulkPasswordResetResult && Array.isArray(bulkPasswordResetResult.results) && bulkPasswordResetResult.results.some(item => item.status !== "updated") ? `
            <div class="bulk-password-reset-results">
              ${bulkPasswordResetResult.results.filter(item => item.status !== "updated").map(item => `
                <span><strong>${escapeHtml(item.email)}</strong>${item.status === "not-activated" ? "Account has not been activated" : "Student was not found"}</span>
              `).join("")}
            </div>
          ` : ""}
        </div>
        <button class="outline-btn" type="button" data-action="regenerateStudentCodes">Generate New Codes for Unregistered Students</button>
        <p id="approvedStudentStatus" class="request-message" aria-live="polite"></p>
      </form>
      ${activationCodeResults.length ? `
        <section class="activation-code-results">
          <div>
            <strong>Save these one-time codes now</strong>
            <p>Codes are displayed only when created. Give each code privately to the matching student.</p>
          </div>
          <button class="outline-btn" data-action="downloadActivationCodes">Download Codes</button>
          <div class="activation-code-list">
            ${activationCodeResults.map(item => `
              <div><span>${escapeHtml(item.email)}</span><code>${escapeHtml(item.activationCode)}</code></div>
            `).join("")}
          </div>
        </section>
      ` : ""}
      <div class="approved-student-summary">
        <div class="approved-student-summary-header">
          <div>
            <strong>${approvedStudents.length} approved ${approvedStudents.length === 1 ? "student" : "students"}</strong>
            ${studentQuery ? `<small>${visibleStudents.length} matching ${visibleStudents.length === 1 ? "student" : "students"}</small>` : ""}
          </div>
          <label class="approved-student-search">
            <span class="sr-only">Search approved students</span>
            <input id="dashboardStudentSearch" type="search" value="${escapeHtml(dashboardStudentSearch)}" placeholder="Search name, email, grade, or status…">
          </label>
        </div>
        <div class="approved-student-list">
          ${visibleStudents.length ? visibleStudents.map((student, index) => `
            <div class="approved-student-row">
              <span class="approved-student-identity">
                <strong>${escapeHtml(student.name || "Name not added")}${student.teacherTestAccount ? ` <span class="test-account-badge">Teacher Test Account</span>` : ""}</strong>
                <span>${escapeHtml(student.email)}${student.grade ? ` · Grade ${escapeHtml(student.grade)}` : ""}</span>
                <small>${student.registered ? "Registered" : student.activationReady ? "Waiting for first login" : student.teacherTestAccount ? "Click New Code to create the first-login access code" : "Needs activation code"}</small>
              </span>
              <div class="actions">
                <button class="primary-btn" data-action="manageStudentPassword" data-email="${escapeHtml(student.email)}">${student.registered ? "Change Password" : "Set Password"}</button>
                <button class="outline-btn" data-action="resetStudentCode" data-email="${escapeHtml(student.email)}">${student.registered ? "Create Reset Code" : "New Code"}</button>
                ${student.hasHomeBackground ? `<button class="outline-btn" data-action="resetStudentBackground" data-email="${escapeHtml(student.email)}">Restore school background</button>` : ""}
                ${student.teacherTestAccount ? "" : `<button class="danger-btn" data-action="removeApprovedStudent" data-email="${escapeHtml(student.email)}">Remove</button>`}
              </div>
              ${teacherPasswordStudentEmail === student.email ? `
                <form class="teacher-student-password-form" data-student-email="${escapeHtml(student.email)}">
                  <div class="teacher-student-password-heading">
                    <div>
                      <strong>Choose a password for ${escapeHtml(student.name || student.email)}</strong>
                      <small>No activation code, old password, or minimum length is required.</small>
                    </div>
                    <button class="text-btn" type="button" data-action="cancelTeacherStudentPassword">Cancel</button>
                  </div>
                  <div class="teacher-student-password-fields">
                    <label class="field" for="teacherStudentPassword-${index}">
                      <span>New password</span>
                      <input id="teacherStudentPassword-${index}" name="newPassword" type="password" autocomplete="new-password" spellcheck="false" required>
                    </label>
                    <label class="field" for="teacherStudentPasswordConfirm-${index}">
                      <span>Confirm password</span>
                      <input id="teacherStudentPasswordConfirm-${index}" name="confirmation" type="password" autocomplete="new-password" spellcheck="false" required>
                    </label>
                  </div>
                  <label class="password-visibility-control" for="showTeacherStudentPassword-${index}">
                    <input id="showTeacherStudentPassword-${index}" type="checkbox" data-password-visibility data-password-targets="teacherStudentPassword-${index} teacherStudentPasswordConfirm-${index}" aria-controls="teacherStudentPassword-${index} teacherStudentPasswordConfirm-${index}">
                    <span>Show passwords</span>
                  </label>
                  <div class="teacher-student-password-actions">
                    <button class="primary-btn" type="submit">Save Student Password</button>
                    <p class="request-message" aria-live="polite">${escapeHtml(teacherPasswordMessage)}</p>
                  </div>
                </form>
              ` : ""}
            </div>
          `).join("") : `<p class="instruction">${approvedStudents.length ? "No students match this search." : "No student emails have been imported yet."}</p>`}
        </div>
      </div>
    </section>
  `;
}

function renderRegisteredStudents() {
  const allRegisteredStudents = approvedStudents
    .filter(student => student.registered)
    .map(student => ({ ...student, rosterDisplayName: formatStudentFirstLast(student.name || student.email) }))
    .sort((a, b) => a.rosterDisplayName.localeCompare(b.rosterDisplayName, undefined, { sensitivity: "base" }));
  const registeredQuery = registeredStudentSearch.trim().toLowerCase();
  const registeredStudents = allRegisteredStudents.filter(student => !registeredQuery || [
    student.rosterDisplayName,
    student.name,
    student.email,
    student.grade ? `grade ${student.grade}` : ""
  ].some(value => String(value || "").toLowerCase().includes(registeredQuery)));
  const gradeGroups = CLASSROOM_GRADES.map(grade => ({
    grade,
    students: registeredStudents.filter(student => String(student.grade || "") === grade)
  }));
  const otherStudents = registeredStudents.filter(student => !CLASSROOM_GRADES.includes(String(student.grade || "")));
  if (otherStudents.length) gradeGroups.push({ grade: "Other", students: otherStudents });
  return `
    <section class="form-card registered-student-roster">
      <header class="registered-student-roster-heading">
        <div>
          <span class="feature-kicker">Activated Accounts</span>
          <h2>Students Who Have Registered</h2>
          <p class="instruction">Only students who completed account activation appear here.</p>
        </div>
        <strong class="registered-student-total" aria-label="${allRegisteredStudents.length} registered students">${allRegisteredStudents.length}</strong>
      </header>
      ${allRegisteredStudents.length ? `
        <div class="registered-student-search-row">
          <label class="registered-student-search" for="registeredStudentSearch">
            <span aria-hidden="true">&#128269;</span>
            <span class="sr-only">Search registered students</span>
            <input id="registeredStudentSearch" type="search" value="${escapeHtml(registeredStudentSearch)}" placeholder="Search registered students…" autocomplete="off">
          </label>
          <small aria-live="polite">${registeredQuery ? `${registeredStudents.length} of ${allRegisteredStudents.length} students shown` : `${allRegisteredStudents.length} activated accounts`}</small>
        </div>
        ${registeredStudents.length ? `
        <div class="registered-student-grade-grid">
          ${gradeGroups.filter(group => group.students.length).map(group => `
            <section class="registered-student-grade-card">
              <header><h3>${group.grade === "Other" ? "Other Accounts" : `Grade ${escapeHtml(group.grade)}`}</h3><span>${group.students.length}</span></header>
              <ol>
                ${group.students.map(student => `
                  <li class="registered-student-name">
                    <span aria-hidden="true">${escapeHtml(forumInitials(student.rosterDisplayName))}</span>
                    <strong>${escapeHtml(student.rosterDisplayName)}</strong>
                    ${student.teacherTestAccount ? `<small>Teacher Test Account</small>` : ""}
                  </li>
                `).join("")}
              </ol>
            </section>
          `).join("")}
        </div>
        ` : emptyCard(`No registered students match “${escapeHtml(registeredStudentSearch.trim())}”.`)}
      ` : emptyCard("No students have activated their accounts yet.")}
    </section>
  `;
}

function renderLegacyDashboard() {
  const sorted = [...links].sort((a, b) => `${a.category}${a.title}`.localeCompare(`${b.category}${b.title}`));
  return `
    ${pageHeader("Teacher Dashboard", "", true)}
    <section class="dashboard-actions">
      <button class="primary-btn" data-action="add">+ Add Website</button>
      <button class="outline-btn" data-action="changePin"> Change PIN</button>
      <button class="outline-btn" data-action="reset">↺ Reset Sample Links</button>
    </section>
    ${renderApprovedStudentManager()}
    <section class="form-card class-timer-editor">
      <div>
        <span class="feature-kicker">Class Timer</span>
        <h2>Class Timer</h2>
        <p class="instruction">Start a timer students can see while they use the launchpad.</p>
      </div>
      <form id="classTimerForm" class="timer-form">
        <div class="field">
          <label for="classTimerTitle">Timer title</label>
          <select id="classTimerTitle">
            ${classTimerTitles.map(title => `<option value="${escapeHtml(title)}" ${title === classTimer.title ? "selected" : ""}>${escapeHtml(title)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="classTimerMinutes">Minutes</label>
          <input id="classTimerMinutes" type="number" min="1" max="120" value="${Math.max(1, Math.round((classTimer.durationSeconds || DEFAULT_CLASS_TIMER.durationSeconds) / 60))}">
        </div>
        <div class="timer-preview">
          <span>Student display</span>
          <strong>${escapeHtml(classTimer.title)}</strong>
          <p>${escapeHtml(classTimerStatusText(classTimer))}</p>
        </div>
        <div class="timer-actions">
          <button class="primary-btn" type="submit">Start Timer</button>
          <button class="outline-btn" type="button" data-action="pauseTimer" ${classTimer.status !== "running" ? "disabled" : ""}>Pause</button>
          <button class="outline-btn" type="button" data-action="resumeTimer" ${classTimer.status !== "paused" ? "disabled" : ""}>Resume</button>
          <button class="outline-btn" type="button" data-action="resetTimer" ${classTimer.status === "idle" ? "disabled" : ""}>Reset</button>
          <button class="danger-btn" type="button" data-action="clearTimer" ${classTimer.status === "idle" ? "disabled" : ""}>Clear</button>
        </div>
      </form>
    </section>
    <h2 class="section-title">Colt Corner Threads</h2>
    <section class="teacher-list">
      ${classThreads.length ? sortedThreads().map(renderTeacherThread).join("") : emptyCard("No Colt Corner topics yet.")}
    </section>
    <h2 class="section-title">Muted Students</h2>
    <section class="teacher-list">
      ${mutedStudents.length ? mutedStudents.map(renderMutedStudent).join("") : emptyCard("No muted students.")}
    </section>
    <h2 class="section-title">Student Launchpad Feedback</h2>
    <section class="teacher-list">
      ${websiteRequests.length ? websiteRequests.map(renderWebsiteRequest).join("") : emptyCard("No student feedback yet.")}
    </section>
    <h2 class="section-title">Manage Links</h2>
    <section class="teacher-list">
      ${sorted.map(renderTeacherLink).join("")}
    </section>
  `;
}

function dashboardSectionDetails() {
  return dashboardSections.find(section => section.id === dashboardSection) || dashboardSections[0];
}

function renderDashboardNavigation() {
  return `
    <nav class="dashboard-nav" aria-label="Teacher dashboard sections">
      <div class="dashboard-nav-heading">
        <span class="feature-kicker">Teacher Controls</span>
        <strong>Dashboard Menu</strong>
      </div>
      <div class="dashboard-nav-items">
        ${dashboardSections.map(section => `
          <button
            type="button"
            class="dashboard-nav-button ${section.id === dashboardSection ? "is-active" : ""}"
            data-action="dashboardSection"
            data-section="${section.id}"
            ${section.id === dashboardSection ? 'aria-current="page"' : ""}
          >
            <span class="dashboard-nav-icon" aria-hidden="true">${section.icon}</span>
            <span class="dashboard-nav-label">${escapeHtml(section.navLabel || section.label)}</span>
            ${section.id === "requests" && websiteRequests.length ? `<b>${websiteRequests.length}</b>` : ""}
            ${section.id === "corner" && moderationQueue.length ? `<b>${moderationQueue.length}</b>` : ""}
            ${section.id === "messages" && unreadDirectMessageCount("teacher", "") ? `<b>${unreadDirectMessageCount("teacher", "")}</b>` : ""}

            ${section.id === "passes" && classroomPassData.passes.some(item => item.status === "out") ? `<b>${classroomPassData.passes.filter(item => item.status === "out").length}</b>` : ""}
          </button>
        `).join("")}
      </div>
    </nav>
  `;
}

function renderDashboardOverview() {
  const registered = approvedStudents.filter(student => student.registered).length;
  const waiting = approvedStudents.filter(student => !student.registered).length;
  const activeLinks = links.filter(link => link.active).length;
  const metrics = [
    ["Approved Students", approvedStudents.length, "students"],
    ["Registered", registered, "registered"],
    ["Awaiting First Login", waiting, "students"],

    ["Students Currently Out", classroomPassData.passes.filter(item => item.status === "out").length, "passes"],
    ["Colt Corner Topics", classThreads.length, "corner"],
    ["Posts Awaiting Review", moderationQueue.length, "corner"],
    ["Launchpad Feedback", websiteRequests.length, "requests"],
    ["Muted Students", mutedStudents.length, "corner"]
  ];
  return `
    <section class="dashboard-overview" aria-label="Dashboard overview">
      <div class="dashboard-metric-grid">
        ${metrics.map(([label, value, section]) => `
          <button class="dashboard-metric-card" data-action="dashboardSection" data-section="${section}">
            <span>${escapeHtml(label)}</span>
            <strong>${value}</strong>
            <small>View details →</small>
          </button>
        `).join("")}
      </div>
      <section class="dashboard-quick-panel">
        <div>
          <span class="feature-kicker">Quick Actions</span>
          <h3>What would you like to manage?</h3>
          <p class="instruction">${activeLinks} of ${links.length} websites are currently visible to students.</p>
        </div>
        <div class="dashboard-quick-actions">
          <button class="primary-btn" data-action="add">+ Add Website</button>
          <button class="outline-btn" data-action="open" data-url="${GOOGLE_CLASSROOM_URL}">Open Google Classroom</button>
          <button class="outline-btn" data-action="dashboardSection" data-section="passes">Classroom Pass Log</button>
          <button class="outline-btn" data-action="dashboardSection" data-section="students">Manage Student Access</button>
          <button class="outline-btn" data-action="dashboardSection" data-section="tools">Open Classroom Tools</button>
          <button class="outline-btn" data-action="dashboardSection" data-section="requests">Review Feedback</button>
        </div>
      </section>
      <section class="dashboard-status-panel">
        <div>
          <span class="dashboard-status-dot ${classTimer.status === "running" ? "" : "is-idle"}"></span>
          <span>Class Timer</span>
          <strong>${escapeHtml(classTimerStatusText(classTimer))}</strong>
        </div>
      </section>
    </section>
  `;
}

function renderDashboardClassroomTools() {
  const legacy = renderLegacyDashboard();
  const start = legacy.indexOf('<section class="form-card class-timer-editor">');
  const end = legacy.indexOf('<h2 class="section-title">Colt Corner Threads</h2>');
  return `<div class="dashboard-tools-grid">${legacy.slice(start, end)}</div>`;
}

function renderModerationReasons(item) {
  const reasons = Array.isArray(item.moderationReasons) ? item.moderationReasons : [];
  return reasons.length
    ? `<ul class="moderation-reason-list">${reasons.map(reason => `<li>${escapeHtml(reason.label)}</li>`).join("")}</ul>`
    : `<p class="instruction">No rule details were recorded.</p>`;
}

function renderPendingModerationCard(item) {
  const submitted = formatShortDate(item.submittedAt);
  return `
    <article class="teacher-card moderation-card" data-moderation-card="${escapeHtml(item.id)}">
      <div class="moderation-card-heading">
        <div>
          <span class="feature-kicker">${item.type === "reply" ? "Pending Reply" : "Pending Topic"}</span>
          <h3>${escapeHtml(item.studentName || "Student")}</h3>
          <p class="meta">Grade ${escapeHtml(item.audienceGrade || "—")} board • ${escapeHtml(forumRoleLabel(item.grade))}${submitted ? ` • ${escapeHtml(submitted)}` : ""}</p>
        </div>
        <span class="moderation-status-pill is-pending">Needs Review</span>
      </div>
      ${item.type === "topic" ? `
        <label class="field">
          <span>Topic title</span>
          <input class="moderation-edit-title" maxlength="80" value="${escapeHtml(item.title)}">
        </label>
      ` : ""}
      <label class="field">
        <span>Message</span>
        <textarea class="moderation-edit-message" maxlength="${item.type === "topic" ? "360" : "320"}">${escapeHtml(item.message)}</textarea>
      </label>
      <div class="moderation-trigger-panel">
        <strong>Why it was flagged</strong>
        ${renderModerationReasons(item)}
      </div>
      <div class="actions moderation-actions">
        <button class="primary-btn" data-action="moderatePost" data-moderation-action="approve" data-id="${escapeHtml(item.id)}">Approve</button>
        <button class="outline-btn" data-action="moderatePost" data-moderation-action="edit_approve" data-id="${escapeHtml(item.id)}">Edit and Approve</button>
        <button class="outline-btn" data-action="moderatePost" data-moderation-action="reject" data-id="${escapeHtml(item.id)}">Reject</button>
        <button class="danger-btn" data-action="moderatePost" data-moderation-action="delete" data-id="${escapeHtml(item.id)}">Delete</button>
      </div>
    </article>
  `;
}

function renderRecentModerationItem(item) {
  const moderated = formatShortDate(item.moderatedAt);
  const approved = item.moderationStatus === "approved";
  return `
    <article class="teacher-card moderation-recent-card">
      <div class="moderation-card-heading">
        <div>
          <strong>${escapeHtml(item.studentName || "Student")}</strong>
          <p class="meta">Grade ${escapeHtml(item.audienceGrade || "—")} board • ${item.type === "reply" ? "Reply" : "Topic"}${moderated ? ` • ${escapeHtml(moderated)}` : ""}${item.moderatedBy ? ` • ${escapeHtml(item.moderatedBy)}` : ""}</p>
        </div>
        <span class="moderation-status-pill ${approved ? "is-approved" : "is-rejected"}">${approved ? "Approved" : "Rejected"}</span>
      </div>
      <p class="instruction">${escapeHtml(item.message)}</p>
      ${renderModerationReasons(item)}
    </article>
  `;
}

let cornerAdminSection = 'review';
const cornerAdminPages = {};
const cornerReplyPages = {};
function cornerAdminPager(key, count, size = 8, threadId = '') {
  const pages = Math.max(1, Math.ceil(count / size));
  const state = threadId ? cornerReplyPages : cornerAdminPages;
  const page = state[key] = Math.max(0, Math.min(state[key] || 0, pages - 1));
  return { page, html: count ? `<nav class="profile-picker-pages" aria-label="${threadId ? 'Reply' : 'Moderation'} pages">
    <button type="button" class="outline-btn" data-action="cornerAdminPage" data-key="${escapeHtml(key)}" data-thread="${escapeHtml(threadId)}" data-page="${page - 1}" ${page === 0 ? 'disabled' : ''}>Previous</button>
    <span role="status">Page ${page + 1} of ${pages} · ${count} total</span>
    <button type="button" class="outline-btn" data-action="cornerAdminPage" data-key="${escapeHtml(key)}" data-thread="${escapeHtml(threadId)}" data-page="${page + 1}" ${page === pages - 1 ? 'disabled' : ''}>Next</button></nav>` : '' };
}
function renderDashboardColtCorner() {
  const gradeThreads = visibleColtCornerThreads();
  const queue = moderationQueue.filter(item => item.audienceGrade === teacherColtCornerGrade);
  const history = recentlyModerated.filter(item => item.audienceGrade === teacherColtCornerGrade);
  const sections = [
    ['review', 'Needs Review', queue, renderPendingModerationCard, 'Held messages are hidden from students. Review, edit, approve, or reject them here.', 'All caught up—no messages need review.'],
    ['topics', 'Topics & Replies', gradeThreads, renderTeacherThread, 'Open a topic to read its message and replies or manage individual posts.', 'No topics in this grade yet.'],
    ['history', 'Review History', history, renderRecentModerationItem, 'Recent moderation decisions for this grade.', 'No recently moderated posts.'],
    ['muted', 'Muted Students', mutedStudents, renderMutedStudent, 'Posting restrictions across all grades. Unmute a student to restore posting access.', 'No muted students.']
  ];
  const active = sections.find(s => s[0] === cornerAdminSection) || sections[0];
  const [key, label, items, renderer, help, empty] = active;
  const pagination = cornerAdminPager(teacherColtCornerGrade + '-' + key, items.length);
  return `${renderColtCornerGradeTabs()}
    <section class="corner-admin" aria-label="Colt Corner moderation">
      <header class="dashboard-subheading"><div><span class="feature-kicker">Teacher workspace</span><h3>Colt Corner Moderation</h3><p>Grade ${escapeHtml(teacherColtCornerGrade)} discussions</p></div></header>
      <nav class="corner-admin-tabs" aria-label="Moderation sections">${sections.map(([id, name, list]) => `<button type="button" class="outline-btn" data-action="cornerAdminSection" data-section="${id}" aria-pressed="${key === id}">${name}<span>${list.length}</span></button>`).join('')}</nav>
      <div class="corner-admin-panel"><h3 tabindex="-1" id="cornerAdminHeading">${label}</h3><p class="instruction">${help}</p>
      <p id="moderationDashboardStatus" class="request-message" aria-live="polite"></p>
      <div class="teacher-list">${items.length ? items.slice(pagination.page * 8, pagination.page * 8 + 8).map(renderer).join('') : emptyCard(empty)}</div>
      ${pagination.html}</div>
    </section>`;
}

function renderDashboardRequests() {
  return `
    <section>
      <div class="dashboard-subheading">
        <div><span class="feature-kicker">Student Suggestions & Reports</span><h3>Pending Launchpad Feedback</h3></div>
        <span class="dashboard-count">${websiteRequests.length}</span>
      </div>
      <div class="teacher-list">
        ${websiteRequests.length ? websiteRequests.map(renderWebsiteRequest).join("") : emptyCard("No student feedback yet.")}
      </div>
    </section>
  `;
}

function filteredDashboardLinks() {
  const query = dashboardLinkSearch.trim().toLowerCase();
  return [...links]
    .filter(link => dashboardLinkCategory === "all" || link.category === dashboardLinkCategory)
    .filter(link => dashboardLinkStatus === "all" || (dashboardLinkStatus === "active" ? link.active : !link.active))
    .filter(link => !query || [link.title, link.category, link.instruction, link.url].some(value => String(value).toLowerCase().includes(query)))
    .sort((a, b) => `${a.category}${a.title}`.localeCompare(`${b.category}${b.title}`));
}

function renderDashboardLinkRow(link) {
  return `
    <article class="dashboard-link-row">
      <div class="dashboard-link-name">
        <strong>${escapeHtml(link.title)}</strong>
        <small>${escapeHtml(link.url)}</small>
      </div>
      <span class="dashboard-category-pill">${escapeHtml(link.category)}</span>
      <label class="toggle-row dashboard-link-toggle">
        <span>${link.active ? "Active" : "Hidden"}</span>
        <span class="switch"><input type="checkbox" data-action="toggleActive" data-id="${link.id}" ${link.active ? "checked" : ""}><span class="slider"></span></span>
      </label>
      <div class="actions">
        <button class="outline-btn" data-action="edit" data-id="${link.id}">Edit</button>
        <button class="danger-btn" data-action="delete" data-id="${link.id}">Delete</button>
      </div>
    </article>
  `;
}

function renderDashboardWebsites() {
  const filtered = filteredDashboardLinks();
  const pageCount = Math.max(1, Math.ceil(filtered.length / DASHBOARD_LINKS_PER_PAGE));
  dashboardLinkPage = Math.min(dashboardLinkPage, pageCount);
  const start = (dashboardLinkPage - 1) * DASHBOARD_LINKS_PER_PAGE;
  const visible = filtered.slice(start, start + DASHBOARD_LINKS_PER_PAGE);
  return `
    <section class="dashboard-website-manager">
      <div class="dashboard-manager-toolbar">
        <label class="dashboard-search">
          <span class="sr-only">Search websites</span>
          <input id="dashboardLinkSearch" type="search" value="${escapeHtml(dashboardLinkSearch)}" placeholder="Search websites…">
        </label>
        <label>
          <span class="sr-only">Filter by category</span>
          <select id="dashboardLinkCategory">
            <option value="all">All categories</option>
            ${categories.map(category => `<option value="${escapeHtml(category)}" ${dashboardLinkCategory === category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}
          </select>
        </label>
        <label>
          <span class="sr-only">Filter by status</span>
          <select id="dashboardLinkStatus">
            <option value="all" ${dashboardLinkStatus === "all" ? "selected" : ""}>All statuses</option>
            <option value="active" ${dashboardLinkStatus === "active" ? "selected" : ""}>Active</option>
            <option value="hidden" ${dashboardLinkStatus === "hidden" ? "selected" : ""}>Hidden</option>
          </select>
        </label>
        <button class="primary-btn" data-action="add">+ Add Website</button>
      </div>
      <div class="dashboard-manager-summary">
        <strong>${filtered.length} ${filtered.length === 1 ? "website" : "websites"}</strong>
        <span>Page ${dashboardLinkPage} of ${pageCount}</span>
      </div>
      <div class="dashboard-link-table" aria-live="polite">
        <div class="dashboard-link-header" aria-hidden="true"><span>Website</span><span>Category</span><span>Status</span><span>Actions</span></div>
        ${visible.length ? visible.map(renderDashboardLinkRow).join("") : emptyCard("No websites match these filters.")}
      </div>
      ${pageCount > 1 ? `
        <div class="dashboard-pagination" aria-label="Website pages">
          <button class="outline-btn" data-action="dashboardLinkPage" data-page="${dashboardLinkPage - 1}" ${dashboardLinkPage === 1 ? "disabled" : ""}>← Previous</button>
          <span>Page ${dashboardLinkPage} of ${pageCount}</span>
          <button class="outline-btn" data-action="dashboardLinkPage" data-page="${dashboardLinkPage + 1}" ${dashboardLinkPage === pageCount ? "disabled" : ""}>Next →</button>
        </div>
      ` : ""}
    </section>
  `;
}

function renderDashboardSettings() {
  return `
    <div class="dashboard-settings-grid">
      <section class="form-card dashboard-setting-card">
        <span class="feature-kicker">Teacher Security</span>
        <h3>Teacher PIN</h3>
        <p class="instruction">Change the private PIN used to open this dashboard.</p>
        <button class="primary-btn" data-action="changePin">Change Teacher PIN</button>
      </section>
      <section class="form-card dashboard-setting-card">
        <span class="feature-kicker">Website Library</span>
        <h3>Reset Sample Links</h3>
        <p class="instruction">Restore the original sample websites. This removes teacher edits to the link library.</p>
        <button class="danger-btn" data-action="reset">Reset Sample Links</button>
      </section>
      <section class="form-card dashboard-setting-card">
        <span class="feature-kicker">Current Session</span>
        <h3>Sign Out</h3>
        <p class="instruction">Log out when you are finished, especially on a shared computer.</p>
        <button class="outline-btn" data-action="logout">Log Out</button>
      </section>
    </div>
  `;
}

function assignmentStudentCount(assignment) {
  return approvedStudents.filter(student => !assignment.grades.length || assignment.grades.includes(String(student.grade))).length;
}

function renderAssignmentEditor() {
  if (!assignmentEditorId) return "";
  const existing = assignments.find(item => item.id === assignmentEditorId) || null;
  const assignment = existing || {
    title: "", instructions: "", grades: ["4", "5", "6", "7"], dueAt: "",
    acceptedTypes: [".pdf", ".doc", ".docx", ".ppt", ".pptx", ".png", ".jpg", ".jpeg", ".webp", ".txt"],
    maxFileSizeMb: 10, allowResubmissions: true, status: "open"
  };
  const localDue = assignment.dueAt ? new Date(new Date(assignment.dueAt).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "";
  const localDueDate = localDue ? localDue.slice(0, 10) : "";
  const localDueTime = localDue ? localDue.slice(11, 16) : "";
  const timeValues = Array.from({ length: 57 }, (_, index) => {
    const totalMinutes = 6 * 60 + index * 15;
    return `${String(Math.floor(totalMinutes / 60)).padStart(2, "0")}:${String(totalMinutes % 60).padStart(2, "0")}`;
  });
  if (localDueTime && !timeValues.includes(localDueTime)) timeValues.unshift(localDueTime);
  const timeOptions = timeValues.map(value => {
    const [hourValue, minuteValue] = value.split(":").map(Number);
    const totalMinutes = hourValue * 60 + minuteValue;
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;
    const labelHour = hour % 12 || 12;
    return `<option value="${value}" ${localDueTime === value ? "selected" : ""}>${labelHour}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}</option>`;
  }).join("");
  return `
    <section class="assignment-editor-card">
      <header><div><span class="feature-kicker">${existing ? "Edit Assignment" : "New Assignment"}</span><h3>${existing ? escapeHtml(existing.title) : "Create an Assignment"}</h3></div><button class="outline-btn" data-action="closeAssignmentEditor">Close</button></header>
      <form id="assignmentEditorForm" data-id="${existing ? escapeHtml(existing.id) : ""}">
        <label class="field"><span>Assignment title</span><input id="assignmentTitle" maxlength="120" value="${escapeHtml(assignment.title)}" placeholder="Example: Keyboard Shortcuts Practice" required></label>
        <label class="field assignment-instructions-field"><span>Directions</span><textarea id="assignmentInstructions" maxlength="3000" placeholder="Explain what students should complete and submit.">${escapeHtml(assignment.instructions)}</textarea></label>
        <section class="assignment-attachment-editor">
          <div><span class="feature-kicker">Assignment File</span><strong>Attach the document students need</strong><p>Optional: add a Word document, PDF, PowerPoint, image, or text file up to 20 MB.</p></div>
          ${assignment.attachmentOriginalName ? `<div class="current-assignment-attachment"><span><strong>${escapeHtml(assignment.attachmentOriginalName)}</strong><small>${formatFileSize(assignment.attachmentSize)}</small></span><a class="outline-btn" href="/api/assignments/${encodeURIComponent(assignment.id)}/attachment">Download</a><label><input id="assignmentRemoveAttachment" type="checkbox"> Remove this file</label></div>` : ""}
          <label class="assignment-attachment-picker" for="assignmentAttachmentFile"><span aria-hidden="true">＋</span><span><strong>${assignment.attachmentOriginalName ? "Replace assignment file" : "Choose assignment file"}</strong><small>DOC, DOCX, PDF, PPT, PPTX, PNG, JPG, WEBP, or TXT</small></span><input id="assignmentAttachmentFile" type="file" accept=".doc,.docx,.pdf,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.txt"></label>
          <div id="selectedAssignmentAttachment" class="selected-upload-file">${assignment.attachmentOriginalName ? "Keep the current file, or choose a replacement." : "No assignment file selected."}</div>
        </section>
        <fieldset class="assignment-option-group"><legend>Grade levels</legend><div>${["4", "5", "6", "7"].map(grade => `<label><input type="checkbox" name="assignmentGrade" value="${grade}" ${assignment.grades.includes(grade) ? "checked" : ""}> Grade ${grade}</label>`).join("")}</div></fieldset>
        <div class="assignment-schedule-grid">
          <label class="field"><span>Due date</span><input id="assignmentDueDate" type="date" value="${escapeHtml(localDueDate)}"></label>
          <label class="field"><span>Due time</span><select id="assignmentDueTime"><option value="">Select a time</option>${timeOptions}</select></label>
          <label class="field"><span>Status</span><select id="assignmentStatus"><option value="draft" ${assignment.status === "draft" ? "selected" : ""}>Draft</option><option value="open" ${assignment.status === "open" ? "selected" : ""}>Open</option><option value="closed" ${assignment.status === "closed" ? "selected" : ""}>Closed</option><option value="archived" ${assignment.status === "archived" ? "selected" : ""}>Archived</option></select></label>
        </div>
        <fieldset class="assignment-option-group assignment-file-types"><legend>Files students may submit</legend><div>${[[".pdf", "PDF"], [".doc", "Word DOC"], [".docx", "Word DOCX"], [".ppt", "PowerPoint PPT"], [".pptx", "PowerPoint PPTX"], [".png", "PNG"], [".jpg", "JPG"], [".webp", "WEBP"], [".txt", "Text"]].map(([extension, label]) => `<label><input type="checkbox" name="assignmentFileType" value="${extension}" ${assignment.acceptedTypes.includes(extension) || (extension === ".jpg" && assignment.acceptedTypes.includes(".jpeg")) ? "checked" : ""}> ${label}</label>`).join("")}</div></fieldset>
        <label class="field"><span>Maximum file size</span><select id="assignmentMaxSize">${[5, 10, 15].map(size => `<option value="${size}" ${assignment.maxFileSizeMb === size ? "selected" : ""}>${size} MB</option>`).join("")}</select></label>
        <label class="toggle-row assignment-resubmission-toggle"><span>Allow students to replace a submission</span><span class="switch"><input id="assignmentResubmissions" type="checkbox" ${assignment.allowResubmissions ? "checked" : ""}><span class="slider"></span></span></label>
        <p id="assignmentEditorMessage" class="request-message" aria-live="polite"></p>
        <button class="primary-btn" type="submit">${existing ? "Save Assignment" : "Create Assignment"}</button>
      </form>
    </section>
  `;
}

function renderTeacherAssignmentRow(assignment) {
  const assignmentSubmissions = submissions.filter(item => item.assignmentId === assignment.id);
  return `
    <article class="teacher-assignment-row">
      <div><span class="assignment-card-status is-${escapeHtml(assignment.status)}">${escapeHtml(assignment.status)}</span><strong>${escapeHtml(assignment.title)}</strong><small>${escapeHtml(assignmentDueText(assignment))} • ${assignment.grades.length ? `Grades ${escapeHtml(assignment.grades.join(", "))}` : "All grades"}</small></div>
      <div class="teacher-assignment-progress"><strong>${assignmentSubmissions.length}</strong><span>of ${assignmentStudentCount(assignment)} submitted</span></div>
      <div class="actions"><button class="outline-btn" data-action="editAssignment" data-id="${escapeHtml(assignment.id)}">Edit</button><button class="danger-btn" data-action="deleteAssignment" data-id="${escapeHtml(assignment.id)}">Delete</button></div>
    </article>
  `;
}

function filteredSubmissions() {
  const query = dashboardSubmissionSearch.trim().toLowerCase();
  return submissions.filter(item => dashboardAssignmentFilter === "all" || item.assignmentId === dashboardAssignmentFilter)
    .filter(item => dashboardGradeFilter === "all" || item.grade === dashboardGradeFilter)
    .filter(item => dashboardSubmissionStatus === "all" || item.status === dashboardSubmissionStatus)
    .filter(item => !query || [item.studentName, item.studentEmail, item.originalName].some(value => String(value).toLowerCase().includes(query)))
    .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt));
}

function submissionTimingDetails(assignment, submission) {
  if (!assignment?.dueAt || !submission?.submittedAt) return null;
  const dueAt = Date.parse(assignment.dueAt);
  const submittedAt = Date.parse(submission.submittedAt);
  if (!Number.isFinite(dueAt) || !Number.isFinite(submittedAt)) return null;
  if (submittedAt <= dueAt) return { daysLate: 0, label: "On time", className: "is-on-time" };
  const daysLate = Math.ceil((submittedAt - dueAt) / (24 * 60 * 60 * 1000));
  return {
    daysLate,
    label: `Late by ${daysLate} ${daysLate === 1 ? "day" : "days"}`,
    className: "is-late"
  };
}

function renderSubmissionTimingBadge(assignment, submission) {
  const timing = submissionTimingDetails(assignment, submission);
  if (!timing) return "";
  return `<span class="submission-late-badge ${timing.className}" title="Due ${escapeHtml(assignmentDueText(assignment))}">${escapeHtml(timing.label)}</span>`;
}

function renderTeacherSubmissionRow(submission) {
  const assignment = assignments.find(item => item.id === submission.assignmentId);
  return `
    <button class="teacher-submission-row ${selectedSubmissionId === submission.id ? "is-selected" : ""}" data-action="selectSubmission" data-id="${escapeHtml(submission.id)}">
      <span class="submission-student-initial">${escapeHtml((submission.studentName || "S").charAt(0))}</span>
      <span><strong>${escapeHtml(submission.studentName || "Student")}</strong><small>Grade ${escapeHtml(submission.grade)} • ${escapeHtml(assignment ? assignment.title : "Assignment")}</small><span class="submission-row-timing"><span class="submission-time">${escapeHtml(formatShortDate(submission.submittedAt))}</span>${renderSubmissionTimingBadge(assignment, submission)}</span></span>
      <span class="assignment-card-status is-${escapeHtml(submission.status)}">${submission.status === "submitted" ? "New" : escapeHtml(submission.status)}</span>
    </button>
  `;
}

function renderTeacherSubmissionPreview(submission) {
  if (!submission) return `<div class="submission-preview-empty teacher-preview-empty"><strong>Select a submission</strong><span>The student’s work will open here without downloading it.</span></div>`;
  const assignment = assignments.find(item => item.id === submission.assignmentId);
  return `
    <article class="teacher-submission-preview">
      <header><div><span class="feature-kicker">Student Submission</span><h3>${escapeHtml(submission.studentName)}</h3><p>Grade ${escapeHtml(submission.grade)} • ${escapeHtml(assignment ? assignment.title : "Assignment")} • Submitted ${escapeHtml(formatShortDate(submission.submittedAt))}</p></div><div class="teacher-submission-status-stack"><span class="assignment-card-status is-${escapeHtml(submission.status)}">${escapeHtml(submission.status)}</span>${renderSubmissionTimingBadge(assignment, submission)}</div></header>
      <div class="submission-file-heading"><div><strong>${escapeHtml(submission.submissionType === "link" ? submission.projectTitle : submission.originalName)}</strong><span>${submission.submissionType === "link" ? "External project link" : formatFileSize(submission.size)}</span></div>${submission.submissionType === "link" ? `<a class="outline-btn" href="${escapeHtml(submission.projectUrl)}" target="_blank" rel="noopener noreferrer">Open Project</a>` : `<a class="outline-btn" href="/api/submissions/${encodeURIComponent(submission.id)}/file" download>Download</a>`}</div>
      <div class="submission-preview-box teacher-file-preview">${renderSubmissionPreview(submission)}</div>
      ${submission.note ? `<div class="submission-note"><strong>Student note:</strong> ${escapeHtml(submission.note)}</div>` : ""}
      <form id="submissionReviewForm" data-id="${escapeHtml(submission.id)}">
        <label class="field"><span>Teacher feedback</span><textarea id="submissionFeedback" maxlength="1500" placeholder="Add clear feedback for the student">${escapeHtml(submission.feedback)}</textarea></label>
        <div class="submission-review-actions"><button class="outline-btn" type="submit" name="reviewAction" value="reviewed">Mark Reviewed</button><button class="primary-btn" type="submit" name="reviewAction" value="returned">Return to Student</button><button class="danger-btn" type="button" data-action="deleteSubmission" data-id="${escapeHtml(submission.id)}">Delete</button></div>
        <p id="submissionReviewMessage" class="request-message" aria-live="polite"></p>
      </form>
    </article>
  `;
}

function renderDashboardAssignments() {
  const openAssignments = assignments.filter(item => item.status === "open").length;
  const newSubmissions = submissions.filter(item => item.status === "submitted").length;
  const returned = submissions.filter(item => item.status === "returned").length;
  const missing = assignments.filter(item => item.status === "open").reduce((total, assignment) => total + Math.max(0, assignmentStudentCount(assignment) - submissions.filter(item => item.assignmentId === assignment.id).length), 0);
  const visible = filteredSubmissions();
  const selected = visible.find(item => item.id === selectedSubmissionId) || visible[0] || null;
  selectedSubmissionId = selected ? selected.id : "";
  return `
    <section class="teacher-assignment-dashboard">
      <div class="assignment-metric-grid">${[["Open Assignments", openAssignments], ["New Submissions", newSubmissions], ["Missing", missing], ["Returned", returned]].map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("")}</div>
      <div class="assignment-manager-heading assignment-list-heading"><div><span class="feature-kicker">Class Work</span><h3>Assignments</h3></div><button class="primary-btn" data-action="newAssignment">+ Create Assignment</button></div>
      ${renderAssignmentEditor()}
      <div class="teacher-assignment-list">${assignments.length ? assignments.map(renderTeacherAssignmentRow).join("") : emptyCard("No assignments yet. Create the first assignment when you are ready.")}</div>
      <div class="assignment-manager-heading submission-inbox-heading"><div><span class="feature-kicker">Submission Inbox</span><h3>Student Work</h3></div><span class="dashboard-count">${visible.length}</span></div>
      <div class="submission-filter-toolbar">
        <label class="dashboard-search"><span class="sr-only">Search students</span><input id="dashboardSubmissionSearch" type="search" value="${escapeHtml(dashboardSubmissionSearch)}" placeholder="Search students…"></label>
        <select id="dashboardAssignmentFilter" aria-label="Filter by assignment"><option value="all">All assignments</option>${assignments.map(item => `<option value="${escapeHtml(item.id)}" ${dashboardAssignmentFilter === item.id ? "selected" : ""}>${escapeHtml(item.title)}</option>`).join("")}</select>
        <select id="dashboardGradeFilter" aria-label="Filter by grade"><option value="all">All grades</option>${["4", "5", "6", "7"].map(grade => `<option value="${grade}" ${dashboardGradeFilter === grade ? "selected" : ""}>Grade ${grade}</option>`).join("")}</select>
        <select id="dashboardSubmissionStatus" aria-label="Filter by status"><option value="all">All statuses</option><option value="submitted" ${dashboardSubmissionStatus === "submitted" ? "selected" : ""}>New</option><option value="reviewed" ${dashboardSubmissionStatus === "reviewed" ? "selected" : ""}>Reviewed</option><option value="returned" ${dashboardSubmissionStatus === "returned" ? "selected" : ""}>Returned</option></select>
      </div>
      <div class="teacher-submission-split"><div class="teacher-submission-list">${visible.length ? visible.map(renderTeacherSubmissionRow).join("") : emptyCard("No submissions match these filters.")}</div>${renderTeacherSubmissionPreview(selected)}</div>
    </section>
  `;
}

function studentGradeNumber(student) {
  const match = String(student && student.grade || "").match(/[4-7]/);
  return match ? match[0] : "";
}

function gradebookAssignmentsFor(grade) {
  return assignments.filter(assignment => assignment.status !== "archived" && assignment.status !== "draft" && (
    !assignment.grades.length || assignment.grades.includes(grade)
  ));
}

function renderGradebookStudentRow(student, gradeAssignments) {
  const email = String(student.email || "").toLowerCase();
  const relevantAssignments = dashboardGradebookAssignment === "all"
    ? gradeAssignments
    : gradeAssignments.filter(item => item.id === dashboardGradebookAssignment);
  const studentSubmissions = submissions.filter(item => item.studentEmail.toLowerCase() === email && relevantAssignments.some(assignment => assignment.id === item.assignmentId));
  const submitted = studentSubmissions.length;
  const missing = Math.max(0, relevantAssignments.length - submitted);
  const reviewed = studentSubmissions.filter(item => item.status === "reviewed").length;
  const returned = studentSubmissions.filter(item => item.status === "returned").length;
  const latest = [...studentSubmissions].sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt))[0];
  const focusedAssignment = dashboardGradebookAssignment === "all" ? null : relevantAssignments[0];
  const focusedSubmission = focusedAssignment ? studentSubmissions.find(item => item.assignmentId === focusedAssignment.id) : null;
  return `
    <article class="gradebook-student-row">
      <div class="gradebook-student-name"><span class="submission-student-initial">${escapeHtml((student.name || "S").charAt(0))}</span><span><strong>${escapeHtml(student.name || "Student")}</strong><small>${escapeHtml(student.email || "")}</small></span></div>
      <span>${relevantAssignments.length}</span>
      <span class="gradebook-positive">${submitted}</span>
      <span class="gradebook-missing ${missing ? "has-missing" : ""}">${missing}</span>
      <span>${reviewed}</span>
      <span>${returned}</span>
      <span class="gradebook-latest">${focusedAssignment
        ? `<span class="assignment-card-status is-${escapeHtml(focusedSubmission ? focusedSubmission.status : "todo")}">${focusedSubmission ? escapeHtml(focusedSubmission.status) : "Missing"}</span>`
        : (latest ? escapeHtml(formatShortDate(latest.submittedAt)) : "No submissions")}</span>
      <button class="outline-btn" data-action="viewGradebookStudent" data-student="${escapeHtml(student.name || student.email)}">View Work</button>
    </article>
  `;
}

function renderDashboardGradebooks() {
  const grade = dashboardGradebookGrade;
  const gradeAssignments = gradebookAssignmentsFor(grade);
  const query = dashboardGradebookSearch.trim().toLowerCase();
  const gradeStudents = approvedStudents.filter(student => studentGradeNumber(student) === grade);
  const students = gradeStudents
    .filter(student => !query || [student.name, student.email].some(value => String(value || "").toLowerCase().includes(query)))
    .sort((a, b) => String(a.name || a.email).localeCompare(String(b.name || b.email)));
  const gradeStudentEmails = new Set(gradeStudents.map(student => String(student.email || "").toLowerCase()));
  const gradeSubmissions = submissions.filter(item => gradeStudentEmails.has(item.studentEmail.toLowerCase()) && gradeAssignments.some(assignment => assignment.id === item.assignmentId));
  const totalExpected = gradeStudents.length * (dashboardGradebookAssignment === "all" ? gradeAssignments.length : Math.min(1, gradeAssignments.filter(item => item.id === dashboardGradebookAssignment).length));
  const visibleSubmitted = dashboardGradebookAssignment === "all" ? gradeSubmissions : gradeSubmissions.filter(item => item.assignmentId === dashboardGradebookAssignment);
  return `
    <section class="gradebook-dashboard">
      <div class="gradebook-tabs" role="tablist" aria-label="Gradebook grade levels">${["4", "5", "6", "7"].map(value => `<button class="${grade === value ? "is-active" : ""}" data-action="gradebookGrade" data-grade="${value}">Grade ${value}<span>${approvedStudents.filter(student => studentGradeNumber(student) === value).length}</span></button>`).join("")}</div>
      <div class="gradebook-summary-grid">
        <div><span>Students</span><strong>${gradeStudents.length}</strong></div>
        <div><span>Assignments</span><strong>${gradeAssignments.length}</strong></div>
        <div><span>Submitted</span><strong>${visibleSubmitted.length}</strong></div>
        <div><span>Missing</span><strong>${Math.max(0, totalExpected - visibleSubmitted.length)}</strong></div>
      </div>
      <div class="gradebook-toolbar">
        <label class="dashboard-search"><span class="sr-only">Search this gradebook</span><input id="dashboardGradebookSearch" type="search" value="${escapeHtml(dashboardGradebookSearch)}" placeholder="Search Grade ${grade} students…"></label>
        <label><span class="sr-only">Choose assignment</span><select id="dashboardGradebookAssignment"><option value="all">All assignments</option>${gradeAssignments.map(assignment => `<option value="${escapeHtml(assignment.id)}" ${dashboardGradebookAssignment === assignment.id ? "selected" : ""}>${escapeHtml(assignment.title)}</option>`).join("")}</select></label>
      </div>
      <div class="gradebook-table" aria-live="polite">
        <div class="gradebook-header" aria-hidden="true"><span>Student</span><span>Assigned</span><span>Submitted</span><span>Missing</span><span>Reviewed</span><span>Returned</span><span>Latest / Status</span><span>Action</span></div>
        ${students.length ? students.map(student => renderGradebookStudentRow(student, gradeAssignments)).join("") : emptyCard(`No Grade ${grade} students match this search.`)}
      </div>
    </section>
  `;
}

function classroomPassStatusLabel(pass) {
  if (pass.status === "out") return "Currently Out";
  if (pass.status === "corrected") return "Teacher Corrected";
  return "Returned";
}

function renderClassroomPassActiveCard(pass) {
  return `
    <article class="classroom-pass-current-card">
      <span class="classroom-pass-current-avatar" aria-hidden="true">${escapeHtml((pass.studentName || "S").charAt(0))}</span>
      <div>
        <span class="feature-kicker">Currently Out</span>
        <h3>${escapeHtml(pass.studentName)}</h3>
        <p>Grade ${escapeHtml(pass.grade)} · ${escapeHtml(pass.destination)}</p>
      </div>
      <div class="classroom-pass-current-time">
        <span>Left at ${escapeHtml(formatClassroomPassTime(pass.outAt))}</span>
        <strong data-pass-start="${escapeHtml(pass.outAt)}">${escapeHtml(classroomPassDuration(pass.outAt))}</strong>
      </div>
      <button class="primary-btn" data-action="teacherReturnClassroomPass" data-id="${escapeHtml(pass.id)}">Mark Returned</button>
    </article>
  `;
}

function renderClassroomPassTableRow(pass) {
  const active = pass.status === "out";
  return `
    <article class="classroom-pass-log-row ${active ? "is-active" : ""}">
      <span class="classroom-pass-student-cell"><strong>${escapeHtml(pass.studentName)}</strong><small>${escapeHtml(pass.studentEmail)}</small></span>
      <span data-label="Grade">${escapeHtml(pass.grade)}</span>
      <span data-label="Destination">${escapeHtml(pass.destination)}</span>
      <span data-label="Left">${escapeHtml(formatClassroomPassTime(pass.outAt))}</span>
      <span data-label="Returned">${active ? "—" : escapeHtml(formatClassroomPassTime(pass.returnedAt))}</span>
      <span data-label="Duration" data-pass-start="${escapeHtml(pass.outAt)}" ${active ? "" : `data-pass-end="${escapeHtml(pass.returnedAt)}"`}>${escapeHtml(classroomPassDuration(pass.outAt, active ? Date.now() : pass.returnedAt))}</span>
      <span data-label="Status"><b class="classroom-pass-status is-${escapeHtml(pass.status)}">${escapeHtml(classroomPassStatusLabel(pass))}</b></span>
      <span class="classroom-pass-row-actions">
        ${active ? `<button class="outline-btn" data-action="teacherReturnClassroomPass" data-id="${escapeHtml(pass.id)}">Return</button>` : ""}
        <button class="danger-btn" data-action="deleteClassroomPass" data-id="${escapeHtml(pass.id)}">Delete</button>
      </span>
    </article>
  `;
}

function renderDashboardClassroomPasses() {
  const passes = classroomPassData.passes;
  const active = passes.filter(pass => pass.status === "out");
  const todayKey = classroomPassDateKey(new Date());
  const today = passes.filter(pass => classroomPassDateKey(pass.outAt) === todayKey);
  const completedToday = today.filter(pass => pass.returnedAt);
  const averageSeconds = completedToday.length
    ? completedToday.reduce((total, pass) => total + Math.max(0, (Date.parse(pass.returnedAt) - Date.parse(pass.outAt)) / 1000), 0) / completedToday.length
    : 0;
  const query = classroomPassSearch.trim().toLowerCase();
  const filtered = passes
    .filter(pass => !classroomPassDateFilter || classroomPassDateKey(pass.outAt) === classroomPassDateFilter)
    .filter(pass => classroomPassGradeFilter === "all" || pass.grade === classroomPassGradeFilter)
    .filter(pass => classroomPassDestinationFilter === "all" || pass.destination === classroomPassDestinationFilter)
    .filter(pass => classroomPassStatusFilter === "all" || pass.status === classroomPassStatusFilter)
    .filter(pass => !query || `${pass.studentName} ${pass.studentEmail}`.toLowerCase().includes(query));
  return `
    <section class="classroom-pass-dashboard">
      <section class="classroom-pass-settings-card">
        <div>
          <span class="feature-kicker">Teacher Controls</span>
          <h3>Pass Availability</h3>
          <p class="instruction">Students must still receive your permission before using the pass.</p>
        </div>
        <label class="toggle-row classroom-pass-enabled-toggle">
          <span>${classroomPassData.config.enabled ? "Available to students" : "Passes are paused"}</span>
          <span class="switch"><input id="classroomPassEnabled" type="checkbox" ${classroomPassData.config.enabled ? "checked" : ""}><span class="slider"></span></span>
        </label>
        <label class="field classroom-pass-capacity"><span>Students allowed out at once</span><select id="classroomPassCapacity">${[1, 2, 3, 4].map(value => `<option value="${value}" ${classroomPassData.config.maxActive === value ? "selected" : ""}>${value}</option>`).join("")}</select></label>
      </section>

      <section class="classroom-pass-current-section">
        <div class="assignment-manager-heading"><div><span class="feature-kicker">Live Status</span><h3>Currently Out</h3></div><span class="dashboard-count">${active.length}</span></div>
        <div class="classroom-pass-current-list">
          ${active.length ? active.map(renderClassroomPassActiveCard).join("") : `<div class="classroom-pass-all-present"><span aria-hidden="true">✓</span><strong>Everyone is currently in the classroom.</strong></div>`}
        </div>
      </section>

      <section class="classroom-pass-today-section">
        <div class="assignment-manager-heading"><div><span class="feature-kicker">Today at a Glance</span><h3>Simple Daily Summary</h3></div><a class="outline-btn" href="/api/classroom-pass/export">Download Excel Log</a></div>
        <div class="classroom-pass-metric-grid">
          <div><span>Currently Out</span><strong>${active.length}</strong></div>
          <div><span>Total Passes Today</span><strong>${today.length}</strong></div>
          <div><span>Average Time Out</span><strong>${completedToday.length ? `${Math.max(1, Math.round(averageSeconds / 60))} min` : "—"}</strong></div>
          <div><span>Unreturned Passes</span><strong>${active.length}</strong></div>
        </div>
      </section>

      <section class="classroom-pass-history-section">
        <div class="assignment-manager-heading"><div><span class="feature-kicker">Pass History</span><h3>Student Pass Activity</h3></div><span class="dashboard-count">${filtered.length}</span></div>
        <div class="classroom-pass-filters">
          <label class="dashboard-search"><span class="sr-only">Search students</span><input id="classroomPassSearch" type="search" value="${escapeHtml(classroomPassSearch)}" placeholder="Search student name…"></label>
          <label><span class="sr-only">Choose date</span><input id="classroomPassDate" type="date" value="${escapeHtml(classroomPassDateFilter)}"></label>
          <label><span class="sr-only">Filter grade</span><select id="classroomPassGrade"><option value="all">All grades</option>${["4", "5", "6", "7"].map(grade => `<option value="${grade}" ${classroomPassGradeFilter === grade ? "selected" : ""}>Grade ${grade}</option>`).join("")}</select></label>
          <label><span class="sr-only">Filter destination</span><select id="classroomPassDestinationFilter"><option value="all">All destinations</option>${classroomPassData.destinations.map(destination => `<option value="${escapeHtml(destination)}" ${classroomPassDestinationFilter === destination ? "selected" : ""}>${escapeHtml(destination)}</option>`).join("")}</select></label>
          <label><span class="sr-only">Filter status</span><select id="classroomPassStatus"><option value="all">All statuses</option><option value="out" ${classroomPassStatusFilter === "out" ? "selected" : ""}>Currently Out</option><option value="returned" ${classroomPassStatusFilter === "returned" ? "selected" : ""}>Returned</option><option value="corrected" ${classroomPassStatusFilter === "corrected" ? "selected" : ""}>Teacher Corrected</option></select></label>
        </div>
        <div class="classroom-pass-log-table" aria-live="polite">
          <div class="classroom-pass-log-header" aria-hidden="true"><span>Student</span><span>Grade</span><span>Destination</span><span>Left</span><span>Returned</span><span>Duration</span><span>Status</span><span>Actions</span></div>
          ${filtered.length ? filtered.map(renderClassroomPassTableRow).join("") : emptyCard("No Classroom Pass records match these filters.")}
        </div>
      </section>
      ${classroomPassMessage ? `<p class="classroom-pass-message" role="status">${escapeHtml(classroomPassMessage)}</p>` : ""}
    </section>
  `;
}

function renderDashboardStudentSpotlights() {
  const editing = spotlightEditorId === "new"
    ? null
    : studentSpotlights.find(item => item.id === spotlightEditorId);
  const showEditor = spotlightEditorId === "new" || Boolean(editing);
  const students = [...approvedStudents]
    .filter(student => student && student.email && ["3", "4", "5", "6", "7"].includes(String(student.grade)))
    .map(student => ({
      ...student,
      spotlightDisplayName: formatStudentFirstLast(student.name || student.email)
    }))
    .sort((a, b) => a.spotlightDisplayName.localeCompare(b.spotlightDisplayName, undefined, { sensitivity: "base" }));
  const folderNames = studentSpotlightCollections(studentSpotlights).map(collection => collection.name);
  const sortedSpotlights = [...studentSpotlights].sort((a, b) => {
    const nameComparison = String(a.displayName || "").localeCompare(String(b.displayName || ""), undefined, { sensitivity: "base" });
    return nameComparison || String(a.title || "").localeCompare(String(b.title || ""), undefined, { sensitivity: "base" });
  });
  return `
    <section class="spotlight-dashboard">
      <div class="spotlight-dashboard-heading">
        <div>
          <span class="feature-kicker">Student Showcase</span>
          <h2>Featured Student Work</h2>
          <p class="instruction">Publish selected work to the private student gallery. Guests cannot view this content.</p>
        </div>
        <button class="primary-btn" type="button" data-action="newStudentSpotlight">Feature New Work</button>
      </div>
      ${spotlightStatusMessage ? `<p class="request-message ${spotlightStatusMessage.startsWith("Error:") ? "error" : ""}" role="status">${escapeHtml(spotlightStatusMessage)}</p>` : ""}
      <div class="spotlight-dashboard-search-toolbar">
        <label class="spotlight-dashboard-search" for="spotlightDashboardSearch">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m15.5 15.5 5 5"></path></svg>
          <span class="sr-only">Search featured student work</span>
          <input id="spotlightDashboardSearch" type="search" autocomplete="off" value="${escapeHtml(spotlightDashboardSearchQuery)}" placeholder="Search by student name, project, assignment, email, or grade">
        </label>
        <small id="spotlightDashboardSearchStatus" aria-live="polite">${sortedSpotlights.length} featured ${sortedSpotlights.length === 1 ? "project" : "projects"}.</small>
      </div>
      ${showEditor ? `
        <form id="studentSpotlightForm" class="form-card spotlight-editor" data-id="${escapeHtml(editing && editing.id || "")}">
          <div class="assignment-manager-heading">
            <div><span class="feature-kicker">${editing ? "Edit Spotlight" : "New Spotlight"}</span><h3>${editing ? escapeHtml(editing.title) : "Add Featured Work"}</h3></div>
            <button class="outline-btn" type="button" data-action="closeStudentSpotlightEditor">Close</button>
          </div>
          <div class="form-grid spotlight-editor-grid">
            <div class="field spotlight-student-picker">
              <label for="spotlightStudentSearch">Find a student</label>
              <input id="spotlightStudentSearch" type="search" autocomplete="off" placeholder="Search by first name, last name, email, or grade">
              <label class="spotlight-student-results-label" for="spotlightStudent">Student results</label>
              <select id="spotlightStudent" name="studentEmail" required>
                ${editing?.spotlightRosterId ? `<option value="roster-${escapeHtml(editing.spotlightRosterId)}" selected>${escapeHtml(editing.studentName)} — Grade 2</option>` : ""}
                <option value="">Choose a student</option>
                <option value="manual-grade-3" ${editing && !editing.studentEmail && editing.grade === "3" ? "selected" : ""}>Type a Grade 3 student name</option>
                ${students.map(student => `<option value="${escapeHtml(student.email)}" data-student-search="${escapeHtml(`${student.spotlightDisplayName} ${student.email} grade ${student.grade}`.toLowerCase())}" ${editing && editing.studentEmail === student.email ? "selected" : ""}>${escapeHtml(student.spotlightDisplayName)} — Grade ${escapeHtml(student.grade)}</option>`).join("")}
              </select>
              <small id="spotlightStudentSearchStatus" aria-live="polite">${students.length} students available.</small>
              <details><summary>Import Grade 2 roster</summary><label>Roster file<input type="file" id="spotlightRosterImport" accept=".json,application/json"></label><small id="spotlightRosterStatus" role="status"></small></details>
            </div>
            <div id="spotlightManualStudentField" class="field spotlight-manual-student" ${editing && !editing.studentEmail && editing.grade === "3" ? "" : "hidden"}>
              <label for="spotlightManualStudentName">Grade 3 student name</label>
              <input id="spotlightManualStudentName" name="manualStudentName" maxlength="80" value="${escapeHtml(editing && !editing.studentEmail && editing.grade === "3" ? editing.studentName : "")}" placeholder="Enter the student's first and last name">
              <small>No Launchpad account or email is required.</small>
            </div>
            <div class="field">
              <label for="spotlightTitle">Project title</label>
              <input id="spotlightTitle" name="title" maxlength="120" value="${escapeHtml(editing && editing.title || "")}" required placeholder="Example: Ecosystem Research Project">
            </div>
            <div class="field spotlight-wide-field">
              <label for="spotlightCollection">Assignment folder</label>
              <input id="spotlightCollection" name="collectionName" list="spotlightFolderOptions" maxlength="120" value="${escapeHtml(editing && (editing.collectionName || editing.title) || "")}" required placeholder="Example: Summer Break Assignment">
              <datalist id="spotlightFolderOptions">${folderNames.map(name => `<option value="${escapeHtml(name)}"></option>`).join("")}</datalist>
              <small>Use the same folder name for every project from this assignment.</small>
            </div>
            <div class="field spotlight-wide-field">
              <label for="spotlightFolderPreviewPosition">Assignment folder preview</label>
              <select id="spotlightFolderPreviewPosition" name="folderPreviewPosition">
                <option value="0" ${!editing || !editing.folderPreviewPosition ? "selected" : ""}>Not selected for the five-image preview</option>
                <option value="1" ${editing && editing.folderPreviewPosition === 1 ? "selected" : ""}>Far-left preview</option>
                <option value="2" ${editing && editing.folderPreviewPosition === 2 ? "selected" : ""}>Left preview</option>
                <option value="3" ${editing && editing.folderPreviewPosition === 3 ? "selected" : ""}>Center preview</option>
                <option value="4" ${editing && editing.folderPreviewPosition === 4 ? "selected" : ""}>Right preview</option>
                <option value="5" ${editing && editing.folderPreviewPosition === 5 ? "selected" : ""}>Far-right preview</option>
              </select>
              <small>Choose up to five standout projects for this assignment card. Selecting an occupied position replaces the previous choice.</small>
            </div>
            <div class="field spotlight-wide-field">
              <label for="spotlightDescription">Teacher description</label>
              <textarea id="spotlightDescription" name="description" maxlength="600" rows="4" placeholder="Briefly explain what makes this work special.">${escapeHtml(editing && editing.description || "")}</textarea>
            </div>
            <div class="field">
              <label for="spotlightDisplayName">Student name display</label>
              <select id="spotlightDisplayName" name="displayNameStyle">
                <option value="first-last-initial" ${!editing || editing.displayNameStyle === "first-last-initial" ? "selected" : ""}>First name + last initial</option>
                <option value="first-only" ${editing && editing.displayNameStyle === "first-only" ? "selected" : ""}>First name only</option>
                <option value="anonymous" ${editing && editing.displayNameStyle === "anonymous" ? "selected" : ""}>Anonymous Student</option>
              </select>
            </div>
            <div class="field">
              <label for="spotlightStatus">Visibility</label>
              <select id="spotlightStatus" name="status"><option value="published" ${!editing || editing.status === "published" ? "selected" : ""}>Published</option><option value="hidden" ${editing && editing.status === "hidden" ? "selected" : ""}>Hidden</option></select>
            </div>
            <div class="field">
              <label for="spotlightFile">Project file or preview image</label>
              <input id="spotlightFile" name="file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf,.ppt,.pptx,image/jpeg,image/png,image/webp,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation">
              <small>${editing && editing.hasMedia ? `Current file: ${escapeHtml(editing.mediaOriginalName || "uploaded work")}. ` : ""}For a restricted Google Slides link, upload a PNG or JPG of slide 1 here for a guaranteed thumbnail. Maximum file size: 150 MB.</small>
            </div>
            ${editing ? `<div class="field">
              <label for="spotlightVideo">${editing.hasVideo ? "Replace video" : "Attach video"} (optional)</label>
              <input id="spotlightVideo" name="video" type="file" accept=".mp4,video/mp4">
              <small>MP4, up to 150 MB.</small>
              ${editing.hasVideo ? '<label><input type="checkbox" name="removeVideo"> Remove current video</label>' : ""}
            </div>` : ""}
            <div class="field">
              <label for="spotlightUrl">Approved project link (optional)</label>
              <input id="spotlightUrl" name="projectUrl" type="url" value="${escapeHtml(editing && editing.projectUrl || "")}" placeholder="https://…">
            </div>
            <div class="field">
              <label for="spotlightExpires">Hide automatically (optional)</label>
              <input id="spotlightExpires" name="expiresAt" type="datetime-local" value="${editing && editing.expiresAt ? escapeHtml(editing.expiresAt.slice(0, 16)) : ""}">
            </div>
          </div>
          <div class="actions">
            <button class="primary-btn" type="submit">${editing ? "Save Changes" : "Publish Spotlight"}</button>
            ${editing && editing.hasMedia ? `<button class="outline-btn" type="button" data-action="removeStudentSpotlightFile" data-id="${editing.id}">Remove File</button>` : ""}
          </div>
          <p id="studentSpotlightFormStatus" class="request-message" aria-live="polite"></p>
        </form>
      ` : ""}
      <div class="spotlight-dashboard-list">
        ${sortedSpotlights.length ? sortedSpotlights.map(item => `
          <article class="teacher-card spotlight-dashboard-card ${item.status === "hidden" ? "is-hidden" : ""}" data-dashboard-spotlight-search="${escapeHtml(`${item.displayName} ${item.studentName || ""} ${item.studentEmail || ""} ${item.title} ${item.collectionName || ""} ${item.description || ""} grade ${item.grade} ${item.status}`.toLowerCase())}">
            <figure>${renderSpotlightArtwork(item, true)}</figure>
            <div><span class="feature-kicker">${escapeHtml(item.collectionName || item.title)} · Grade ${escapeHtml(item.grade)} · ${item.status === "hidden" ? "Hidden" : "Published"}${item.folderPreviewPosition ? ` · Preview ${item.folderPreviewPosition}` : ""}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.displayName)}${item.description ? ` — ${escapeHtml(item.description)}` : ""}</p></div>
            <div class="actions"><button class="outline-btn" type="button" data-action="editStudentSpotlight" data-id="${item.id}">Edit</button><button class="danger-btn" type="button" data-action="deleteStudentSpotlight" data-id="${item.id}">Delete</button></div>
          </article>
        `).join("") : emptyCard("No student work has been featured yet.")}
        <div id="spotlightDashboardSearchEmpty" class="empty-card spotlight-dashboard-search-empty" hidden>No featured student work matches that search.</div>
      </div>
    </section>
  `;
}

function renderDashboardSection() {

  if (dashboardSection === "messages") return renderDashboardMessages();
  if (dashboardSection === "passes") return renderDashboardClassroomPasses();
  if (dashboardSection === "students") return renderApprovedStudentManager();
  if (dashboardSection === "registered") return renderRegisteredStudents();
  if (dashboardSection === "tools") return renderDashboardClassroomTools();
  if (dashboardSection === "corner") return renderDashboardColtCorner();
  if (dashboardSection === "spotlights") return renderDashboardStudentSpotlights();
  if (dashboardSection === "requests") return renderDashboardRequests();
  if (dashboardSection === "websites") return renderDashboardWebsites();
  if (dashboardSection === "settings") return renderDashboardSettings();
  return renderDashboardOverview();
}

function renderDashboard() {
  const current = dashboardSectionDetails();
  return `
    ${pageHeader("Teacher Dashboard", "", true)}
    <div class="teacher-dashboard-shell">
      ${renderDashboardNavigation()}
      <main class="dashboard-workspace" id="dashboardWorkspace">
        <header class="dashboard-workspace-header">
          <div>
            <span class="feature-kicker">Teacher Dashboard</span>
            <h2>${escapeHtml(current.label)}</h2>
          </div>
          ${dashboardSection !== "overview" ? `<button class="outline-btn dashboard-overview-button" data-action="dashboardSection" data-section="overview">Back to Overview</button>` : ""}
        </header>
        ${renderDashboardSection()}
      </main>
    </div>
  `;
}

function feedbackMessageStudent(request) {
  const email = String(request.studentEmail || "").trim().toLowerCase();
  const matches = approvedStudents.filter(student => email
    ? String(student.email).toLowerCase() === email
    : String(student.name || "").trim().toLowerCase() === String(request.studentName || "").trim().toLowerCase()
      && String(student.grade) === String(request.grade));
  return matches.length === 1 ? matches[0] : null;
}

function renderWebsiteRequest(request) {
  const submitted = formatShortDate(request.createdAt);
  return `
    <article class="request-card">
      <div>
        <span class="feature-kicker">${escapeHtml(request.feedbackType || "Website suggestion")}</span>
        <h3>${escapeHtml(request.websiteName)}</h3>
        <p class="meta">${escapeHtml(request.studentName)} • Grade ${escapeHtml(request.grade)}</p>
        ${submitted ? `<p class="url-text">Submitted ${escapeHtml(submitted)}</p>` : ""}
      </div>
      <div class="actions">
        <button type="button" class="outline-btn" data-action="messageFeedbackStudent" data-id="${escapeHtml(request.id)}">Message Student</button>
        <button class="danger-btn" data-action="deleteRequest" data-id="${request.id}">Delete</button>
      </div>
    </article>
  `;
}

function renderTeacherThread(thread) {
  const submitted = formatShortDate(thread.createdAt);
  const muted = isStudentMuted(thread.studentName);
  const replies = getThreadReplies(thread);
  const pagination = cornerAdminPager(thread.id, replies.length, 5, thread.id);
  return `
    <details class="teacher-card thread-teacher-card" data-admin-thread="${escapeHtml(thread.id)}">
      <summary><strong>${escapeHtml(thread.title)}</strong><span>${replies.length} ${replies.length === 1 ? 'reply' : 'replies'} · Open topic</span></summary>
      <p class="meta">Grade ${escapeHtml(coltCornerAudienceGrade(thread) || "—")} board • Started by ${escapeHtml(thread.studentName)} • ${escapeHtml(forumRoleLabel(thread.grade))}${submitted ? ` • ${escapeHtml(submitted)}` : ""}${muted ? " • Muted" : ""}</p>
      <p class="instruction">${escapeHtml(thread.body)}</p>
      <h4>Replies</h4>
      ${replies.length ? `<div class="teacher-replies">${replies.slice(pagination.page * 5, pagination.page * 5 + 5).map(reply => renderTeacherReply(thread, reply)).join("")}</div>${pagination.html}` : '<p>No replies yet.</p>'}
      <div class="actions">
        <button class="outline-btn" data-action="muteStudent" data-student="${escapeHtml(thread.studentName)}" ${muted ? "disabled" : ""}>${muted ? "Muted" : "Mute Student"}</button>
        <button class="danger-btn" data-action="deleteThread" data-id="${thread.id}">Delete Topic</button>
      </div>
    </details>
  `;
}

function renderTeacherReply(thread, reply) {
  const submitted = formatShortDate(reply.createdAt);
  const muted = isStudentMuted(reply.studentName);
  return `
    <article class="teacher-reply">
      <p>${escapeHtml(reply.message)}</p>
      <p class="meta">${escapeHtml(reply.studentName)} • ${escapeHtml(forumRoleLabel(reply.grade))}${submitted ? ` • ${escapeHtml(submitted)}` : ""}${muted ? " • Muted" : ""}</p>
      <div class="actions">
        <button class="outline-btn" data-action="muteStudent" data-student="${escapeHtml(reply.studentName)}" ${muted ? "disabled" : ""}>${muted ? "Muted" : "Mute Student"}</button>
        <button class="danger-btn" data-action="deleteReply" data-thread-id="${thread.id}" data-reply-id="${reply.id}">Delete Reply</button>
      </div>
    </article>
  `;
}

function renderMutedStudent(student) {
  const submitted = formatShortDate(student.createdAt);
  return `
    <article class="teacher-card muted-student-card">
      <h3>${escapeHtml(student.name)}</h3>
      ${submitted ? `<p class="meta">Muted ${escapeHtml(submitted)}</p>` : ""}
      <div class="actions">
        <button class="outline-btn" data-action="unmuteStudent" data-id="${student.id}">Unmute</button>
      </div>
    </article>
  `;
}

function renderTeacherLink(link) {
  return `
    <article class="teacher-card">
      <h3>${escapeHtml(link.title)}</h3>
      <p class="meta">${escapeHtml(link.category)}</p>
      <p class="instruction">${escapeHtml(link.instruction)}</p>
      <p class="url-text">${escapeHtml(link.url)}</p>
      <label class="toggle-row">
        <span>Active</span>
        <span class="switch"><input type="checkbox" data-action="toggleActive" data-id="${link.id}" ${link.active ? "checked" : ""}><span class="slider"></span></span>
      </label>
      <div class="actions">
        <button class="primary-btn" data-action="edit" data-id="${link.id}">✎ Edit</button>
        <button class="danger-btn" data-action="delete" data-id="${link.id}">Delete</button>
      </div>
    </article>
  `;
}

function renderEdit(id = null) {
  const existing = links.find(link => link.id === id) || null;
  const title = existing ? "Edit Website" : "Add Website";
  const link = existing || { title: "", instruction: "", url: "", category: categories[0], active: true, todayChoice: false };
  return `
    ${pageHeader(title, "", true)}
    <section class="form-card">
      <form id="websiteForm" class="form-grid" data-id="${existing ? existing.id : ""}">
        <div class="field">
          <label for="siteTitle">Website title</label>
          <input id="siteTitle" value="${escapeHtml(link.title)}" autocomplete="off">
        </div>
        <div class="field">
          <label for="siteInstruction">Teacher instruction</label>
          <textarea id="siteInstruction">${escapeHtml(link.instruction)}</textarea>
        </div>
        <div class="field">
          <label for="siteUrl">Website URL</label>
          <input id="siteUrl" value="${escapeHtml(link.url)}" autocomplete="off" inputmode="url">
        </div>
        <div class="field">
          <label for="siteCategory">Category</label>
          <select id="siteCategory">
            ${categories.map(category => `<option value="${escapeHtml(category)}" ${category === link.category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}
          </select>
        </div>
        <label class="toggle-row">
          <span>Active</span>
          <span class="switch"><input id="siteActive" type="checkbox" ${link.active ? "checked" : ""}><span class="slider"></span></span>
        </label>
        <p id="formError" class="error"></p>
        <button class="primary-btn" type="submit">Save Website</button>
      </form>
    </section>
  `;
}

function renderChangePin() {
  return `
    ${pageHeader("Change Teacher PIN", "", true)}
    <section class="form-card">
      <form id="changePinForm" class="form-grid">
        <div class="field">
          <label for="newPin">New PIN</label>
          <input id="newPin" type="password" inputmode="numeric" maxlength="12" autocomplete="new-password">
        </div>
        <div class="field">
          <label for="confirmPin">Confirm PIN</label>
          <input id="confirmPin" type="password" inputmode="numeric" maxlength="12" autocomplete="new-password">
        </div>
        <p id="pinChangeError" class="error"></p>
        <button class="primary-btn" type="submit">Save PIN</button>
      </form>
    </section>
  `;
}

function renderDirectMessageNotification() {
  const account = isSignedIn() ? `${authSession.role}:${String(authSession.email || "").toLowerCase()}` : "";
  const unread = account ? directMessages.filter(message => isTeacher()
    ? message.senderRole === "student" && !message.readByTeacher
    : message.studentEmail === String(authSession.email || "").toLowerCase() && message.senderRole === "teacher" && !message.readByStudent
  ) : [];
  const count = unread.length;
  if (account !== directMessagePopupAccount || !count) {
    clearTimeout(directMessagePopupTimer);
    directMessagePopupTimer = null;
    directMessagePopupUntil = 0;
    directMessagePopupAccount = account;
  }
  if (!count) return "";
  const seen = directMessagePopupSeen.get(account) || new Set();
  if (unread.some(message => !seen.has(message.id))) {
    unread.forEach(message => seen.add(message.id));
    directMessagePopupSeen.set(account, seen);
    directMessagePopupUntil = Date.now() + 8000;
    clearTimeout(directMessagePopupTimer);
    directMessagePopupTimer = setTimeout(() => {
      directMessagePopupUntil = 0;
      directMessagePopupTimer = null;
      // Remove only the popup: do not rerender forms or mark messages as read.
      document.querySelector(".direct-message-notification")?.remove();
    }, 8000);
  }
  if (Date.now() >= directMessagePopupUntil) return "";
  const message = isTeacher()
    ? `${count} new student ${count === 1 ? "response" : "responses"}`
    : `${count} new ${count === 1 ? "message" : "messages"} from Mr. Nieves`;
  return `
    <button type="button" class="direct-message-notification" data-action="openMessages" role="status" aria-live="polite">
      <span class="direct-message-notification-icon" aria-hidden="true">✉</span>
      <span><strong>Private Messages</strong><small>${escapeHtml(message)}</small></span>
      <b>${count}</b>
    </button>
  `;
}

function renderModal() {
  if (!modal) return "";
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true">
      <section class="modal">
        <h2>${escapeHtml(modal.title)}</h2>
        <p>${escapeHtml(modal.message)}</p>
        <div class="actions">
          <button class="primary-btn" data-action="confirmModal">${escapeHtml(modal.confirmText || "Confirm")}</button>
          <button class="outline-btn" data-action="closeModal">Cancel</button>
        </div>
      </section>
    </div>
  `;
}

function render() {
  window.MyLaunchpad.configure(authSession, myLaunchpadCatalog());
  stopColtRunGame();
  if (["coltCorner", "thread"].includes(screen.name)) markVisibleColtCornerTopicsSeen();
  if (homeNavigationObserver) homeNavigationObserver.disconnect();
  if (screen.name !== "home") {
    homeNavigationMobileOpen = false;
    document.body.classList.remove("home-navigation-open");
  }
  document.body.dataset.theme = theme;
  document.body.dataset.screen = screen.name;
  document.title = screen.name === "coltRun" ? "Colt Run | Classroom Launchpad" : "Classroom Launchpad";
  let html = "";
  if (screen.name === "home") html = renderHome();
  if (screen.name === "category") html = renderCategory(screen.category);
  if (screen.name === "coltRun") html = renderColtRun();
  if (screen.name === "coltCorner") html = renderColtCornerPage();
  if (screen.name === "studentSpotlights") html = renderStudentSpotlightPage();
  if (screen.name === "thread") html = renderThreadDetail(screen.id);
  if (screen.name === "pin") html = renderPin();
  if (screen.name === "login") html = renderLogin();
  if (screen.name === "account") html = renderAccount();
  if (screen.name === "messages") html = renderStudentMessages();
  if (screen.name === "assignments") html = renderAssignmentsPage();
  if (screen.name === "classroomPass") html = renderClassroomPassPage();
  if (screen.name === "dashboard") html = renderDashboard();
  if (screen.name === "edit") html = renderEdit(screen.id);
  if (screen.name === "changePin") html = renderChangePin();
  app.innerHTML = html + renderDirectMessageNotification() + renderClassTimerBadge() + renderModal();
  attachScreenHandlers();
  startClassroomPassTimers();
  observeDeferredVideos(app);
  window.dispatchEvent(new CustomEvent("classroom-launchpad-rendered", {
    detail: {
      screen: screen.name,
      auth: {
        authenticated: Boolean(authSession.authenticated),
        role: authSession.role || "guest",
        email: authSession.email || ""
      }
    }
  }));
}

function updateHomeNavigationActive(targetId) {
  if (!HOME_NAVIGATION_ITEMS.some(item => item.id === targetId)) return;
  homeNavigationActive = targetId;
  document.querySelectorAll(".home-navigation-button[data-target]").forEach(button => {
    const active = button.dataset.target === targetId && !button.classList.contains("home-navigation-top");
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "location");
    else button.removeAttribute("aria-current");
  });
}

function coltCornerAudienceGrade(thread) {
  const audienceGrade = String(thread && thread.audienceGrade || "");
  if (["4", "5", "6", "7"].includes(audienceGrade)) return audienceGrade;
  const authorGrade = String(thread && thread.grade || "");
  return ["4", "5", "6", "7"].includes(authorGrade) ? authorGrade : "";
}

function visibleColtCornerThreads() {
  if (!isTeacher()) return sortedThreads();
  return sortedThreads().filter(thread => coltCornerAudienceGrade(thread) === teacherColtCornerGrade);
}

function renderColtCornerGradeTabs() {
  if (!isTeacher()) return "";
  const read = loadTeacherCornerReadActivity();
  const counts = Object.fromEntries(["4", "5", "6", "7"].map(grade => [grade, classThreads.filter(thread => coltCornerAudienceGrade(thread) === grade).reduce((total, thread) => total + teacherCornerUnreadCount(thread, read), 0)]));
  return `
    <nav class="colt-corner-grade-tabs" aria-label="Choose a Colt Corner grade">
      ${["4", "5", "6", "7"].map(grade => `
        <button
          type="button"
          class="colt-corner-grade-tab ${teacherColtCornerGrade === grade ? "is-active" : ""}"
          data-action="coltCornerGrade"
          data-grade="${grade}"
          aria-label="Grade ${grade}, ${counts[grade] ? `${counts[grade]} unread student posts and replies` : "no unread student activity"}"
          title="${counts[grade] ? "Open this grade, then read the marked topics to clear notifications" : "No unread student activity"}"
          ${teacherColtCornerGrade === grade ? 'aria-current="page"' : ""}
        ><span>Grade ${grade}</span><span class="corner-grade-bell ${counts[grade] ? "has-unread" : ""}" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></svg>${counts[grade] ? `<b>${counts[grade] > 99 ? "99+" : counts[grade]}</b>` : ""}</span></button>
      `).join("")}
    </nav>
    <div class="corner-grade-read-controls">
      <span role="status">${escapeHtml(cornerGradeReadStatus || (counts[teacherColtCornerGrade] ? `Grade ${teacherColtCornerGrade}: ${counts[teacherColtCornerGrade]} unread posts and replies` : `Grade ${teacherColtCornerGrade} is up to date`))}</span>
      <button type="button" class="outline-btn" data-action="markCornerGradeRead" data-grade="${teacherColtCornerGrade}" ${counts[teacherColtCornerGrade] ? "" : "disabled"}>Mark Grade ${teacherColtCornerGrade} as read</button>
    </div>
  `;
}

function setHomeNavigationMobileOpen(open) {
  homeNavigationMobileOpen = Boolean(open);
  document.querySelector(".home-layout")?.classList.toggle("is-mobile-nav-open", homeNavigationMobileOpen);
  document.querySelector(".home-nav-mobile-trigger")?.setAttribute("aria-expanded", String(homeNavigationMobileOpen));
  if (homeNavigationMobileOpen) document.querySelector(".home-navigation-button.is-active")?.focus({ preventScroll: true });
  else if (document.querySelector(".home-quick-navigation")?.contains(document.activeElement)) {
    document.querySelector(".home-nav-mobile-trigger")?.focus({ preventScroll: true });
  }
  syncHomeNavigationAccessibility();
}

function syncHomeNavigationAccessibility() {
  const navigation = document.querySelector(".home-quick-navigation");
  if (!navigation) return;
  const hiddenMobileDrawer = window.matchMedia("(max-width: 1329px)").matches && !homeNavigationMobileOpen;
  navigation.inert = hiddenMobileDrawer;
  if (hiddenMobileDrawer) navigation.setAttribute("aria-hidden", "true");
  else navigation.removeAttribute("aria-hidden");
  document.body.classList.toggle("home-navigation-open", !hiddenMobileDrawer && window.matchMedia("(max-width: 1329px)").matches);
}

function applyHomeNavigationCollapsedState() {
  const layout = document.querySelector(".home-layout");
  const collapseButton = document.querySelector(".home-nav-collapse");
  layout?.classList.toggle("is-nav-collapsed", homeNavigationCollapsed);
  if (collapseButton) {
    collapseButton.setAttribute("aria-label", homeNavigationCollapsed ? "Expand quick navigation" : "Collapse quick navigation");
    collapseButton.setAttribute("aria-expanded", String(!homeNavigationCollapsed));
    collapseButton.querySelector("span").innerHTML = homeNavigationCollapsed ? "&#8250;&#8250;" : "&#8249;&#8249;";
  }
}

function attachHomeNavigation() {
  if (homeNavigationObserver) homeNavigationObserver.disconnect();
  if (screen.name !== "home") return;
  const sections = HOME_NAVIGATION_ITEMS.map(item => document.getElementById(item.id)).filter(Boolean);
  if (!sections.length) return;
  syncHomeNavigationAccessibility();
  const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.3).at(-1) || sections[0];
  updateHomeNavigationActive(current.id);
  if (!("IntersectionObserver" in window)) return;
  homeNavigationObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (visible[0]) updateHomeNavigationActive(visible[0].target.id);
  }, { rootMargin: "-18% 0px -66% 0px", threshold: [0.01, 0.2, 0.5] });
  sections.forEach(section => homeNavigationObserver.observe(section));
}

async function markCurrentDirectMessagesRead(studentEmail) {
  if (!sharedBackend.enabled || !isSignedIn() || !studentEmail) return;
  try {
    const result = await sharedBackend.markDirectMessagesRead(studentEmail);
    if (result && Array.isArray(result.directMessages)) {
      directMessages = normalizeDirectMessages(result.directMessages);
    }
  } catch (error) {
    directMessageStatus = error.message;
  }
}

async function loadApprovedStudents() {
  if (!sharedBackend.enabled || !isTeacher()) return;
  try {
    const result = await sharedBackend.loadApprovedStudents();
    approvedStudents = Array.isArray(result.students) ? result.students : [];
  } catch (error) {
    authMessage = error.message;
  }
}

async function loadClassroomPassData(shouldRender = false) {
  if (!sharedBackend.enabled || !isSignedIn()) return;
  const before = JSON.stringify(classroomPassData);
  classroomPassLoads++;
  try {
    classroomPassData = normalizeClassroomPassPayload(await sharedBackend.loadClassroomPass());
    if (shouldRender && before !== JSON.stringify(classroomPassData)) {
      const active = document.activeElement;
      if (!active || !active.closest(".classroom-pass-filters")) render();
    }
  } catch (error) {
    classroomPassMessage = error.message;
  } finally { classroomPassLoads--; }
}

function updateClassroomPassClocks() {
  if (document.hidden) return;
  document.querySelectorAll("[data-pass-start]").forEach(element => {
    const end = element.dataset.passEnd || Date.now();
    element.textContent = classroomPassDuration(element.dataset.passStart, end);
  });
}

function startClassroomPassTimers() {
  if (classroomPassClock) window.clearInterval(classroomPassClock);
  if (classroomPassRefreshTimer) window.clearInterval(classroomPassRefreshTimer);
  classroomPassClock = 0;
  classroomPassRefreshTimer = 0;
  const relevant = screen.name === "classroomPass" || (screen.name === "dashboard" && dashboardSection === "passes");
  if (!relevant) return;
  updateClassroomPassClocks();
  classroomPassClock = window.setInterval(updateClassroomPassClocks, 1000);
  classroomPassRefreshTimer = window.setInterval(refreshVisibleClassroomPass, 5000);
}

function attachScreenHandlers() {
  attachHomeNavigation();
  document.querySelectorAll("[data-password-visibility]").forEach(control => {
    control.addEventListener("change", event => {
      const visible = event.target.checked;
      String(event.target.dataset.passwordTargets || "").split(/\s+/).filter(Boolean).forEach(id => {
        const input = document.getElementById(id);
        if (input) input.type = visible ? "text" : "password";
      });
    });
  });

  const teacherStudentPasswordForm = document.querySelector(".teacher-student-password-form");
  if (teacherStudentPasswordForm) {
    teacherStudentPasswordForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = teacherStudentPasswordForm.querySelector(".request-message");
      const newPassword = teacherStudentPasswordForm.elements.newPassword.value;
      const confirmation = teacherStudentPasswordForm.elements.confirmation.value;
      status.classList.remove("error");
      if (newPassword !== confirmation) {
        teacherPasswordMessage = "The password entries do not match.";
        status.textContent = teacherPasswordMessage;
        status.classList.add("error");
        return;
      }
      status.textContent = "Saving the student's password…";
      try {
        const result = await sharedBackend.setStudentPassword(teacherStudentPasswordForm.dataset.studentEmail, newPassword);
        approvedStudents = result.students || approvedStudents;
        teacherPasswordMessage = `Password changed for ${result.email}.`;
        render();
      } catch (error) {
        teacherPasswordMessage = error.message;
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  const studentChangePasswordForm = document.getElementById("studentChangePasswordForm");
  if (studentChangePasswordForm) {
    studentChangePasswordForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = document.getElementById("studentChangePasswordStatus");
      const newPassword = document.getElementById("studentNewPassword").value;
      const confirmation = document.getElementById("studentNewPasswordConfirm").value;
      status.classList.remove("error");
      if (newPassword !== confirmation) {
        accountPasswordMessage = "The new password entries do not match.";
        status.textContent = accountPasswordMessage;
        status.classList.add("error");
        return;
      }
      status.textContent = "Updating your password…";
      try {
        await sharedBackend.changeStudentPassword(newPassword);
        accountPasswordMessage = "Your Classroom Launchpad password was updated.";
        studentChangePasswordForm.reset();
        status.textContent = accountPasswordMessage;
      } catch (error) {
        accountPasswordMessage = error.message;
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  const directMessageForm = document.getElementById("directMessageForm");
  if (directMessageForm) {
    if (isTeacher()) document.getElementById("directMessageText").addEventListener("input", event => {
      teacherMessageDrafts.set(directMessageForm.dataset.studentEmail, event.target.value);
    });
    directMessageForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = document.getElementById("directMessageStatus");
      const textarea = document.getElementById("directMessageText");
      const message = textarea.value.trim();
      if (!message) return;
      status.textContent = "Sending…";
      status.classList.remove("error");
      try {
        const result = await sharedBackend.sendDirectMessage(directMessageForm.dataset.studentEmail, message);
        teacherMessageDrafts.delete(directMessageForm.dataset.studentEmail);
        directMessages = normalizeDirectMessages(result && result.directMessages);
        directMessageStatus = "Message sent.";
        render();
        requestAnimationFrame(() => {
          const history = document.querySelector(".direct-message-history");
          if (history) history.scrollTop = history.scrollHeight;
        });
      } catch (error) {
        directMessageStatus = error.message;
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  const teacherMessageSearchInput = document.getElementById("teacherMessageSearch");
  document.getElementById("teacherMessageGrade")?.addEventListener("change", event => {
    teacherMessageGrade = event.target.value;
    teacherMessagePage = 0;
    render();
  });
  if (teacherMessageSearchInput) {
    teacherMessageSearchInput.addEventListener("input", event => {
      teacherMessageSearch = event.target.value;
      teacherMessagePage = 0;
      render();
      const next = document.getElementById("teacherMessageSearch");
      if (next) {
        next.focus();
        next.setSelectionRange(teacherMessageSearch.length, teacherMessageSearch.length);
      }
    });
  }

  const passSearch = document.getElementById("classroomPassSearch");
  if (passSearch) {
    passSearch.addEventListener("input", event => {
      classroomPassSearch = event.target.value;
      render();
      const next = document.getElementById("classroomPassSearch");
      if (next) {
        next.focus();
        next.setSelectionRange(classroomPassSearch.length, classroomPassSearch.length);
      }
    });
  }
  [
    ["classroomPassDate", value => classroomPassDateFilter = value],
    ["classroomPassGrade", value => classroomPassGradeFilter = value],
    ["classroomPassDestinationFilter", value => classroomPassDestinationFilter = value],
    ["classroomPassStatus", value => classroomPassStatusFilter = value]
  ].forEach(([id, update]) => {
    const control = document.getElementById(id);
    if (control) control.addEventListener("change", event => { update(event.target.value); render(); });
  });
  const passEnabled = document.getElementById("classroomPassEnabled");
  if (passEnabled) passEnabled.addEventListener("change", async event => {
    try {
      classroomPassData = normalizeClassroomPassPayload(await sharedBackend.updateClassroomPassConfig({
        enabled: event.target.checked,
        maxActive: classroomPassData.config.maxActive
      }));
      classroomPassMessage = event.target.checked ? "Classroom Pass is available to students." : "Classroom Pass is paused.";
    } catch (error) {
      classroomPassMessage = error.message;
    }
    render();
  });
  const passCapacity = document.getElementById("classroomPassCapacity");
  if (passCapacity) passCapacity.addEventListener("change", async event => {
    try {
      classroomPassData = normalizeClassroomPassPayload(await sharedBackend.updateClassroomPassConfig({
        enabled: classroomPassData.config.enabled,
        maxActive: Number(event.target.value)
      }));
      classroomPassMessage = `Up to ${classroomPassData.config.maxActive} ${classroomPassData.config.maxActive === 1 ? "student" : "students"} may be out at once.`;
    } catch (error) {
      classroomPassMessage = error.message;
    }
    render();
  });
  const studentManagerSearch = document.getElementById("dashboardStudentSearch");
  if (studentManagerSearch) {
    studentManagerSearch.addEventListener("input", event => {
      dashboardStudentSearch = event.target.value;
      render();
      const nextSearch = document.getElementById("dashboardStudentSearch");
      if (nextSearch) {
        nextSearch.focus();
        nextSearch.setSelectionRange(dashboardStudentSearch.length, dashboardStudentSearch.length);
      }
    });
  }
  const registeredSearch = document.getElementById("registeredStudentSearch");
  if (registeredSearch) {
    registeredSearch.addEventListener("input", event => {
      registeredStudentSearch = event.target.value;
      render();
      const nextSearch = document.getElementById("registeredStudentSearch");
      if (nextSearch) {
        nextSearch.focus();
        nextSearch.setSelectionRange(registeredStudentSearch.length, registeredStudentSearch.length);
      }
    });
  }
  const dashboardSearch = document.getElementById("dashboardLinkSearch");
  if (dashboardSearch) {
    dashboardSearch.addEventListener("input", event => {
      dashboardLinkSearch = event.target.value;
      dashboardLinkPage = 1;
      render();
      const nextSearch = document.getElementById("dashboardLinkSearch");
      if (nextSearch) {
        nextSearch.focus();
        nextSearch.setSelectionRange(dashboardLinkSearch.length, dashboardLinkSearch.length);
      }
    });
  }
  const dashboardCategory = document.getElementById("dashboardLinkCategory");
  if (dashboardCategory) {
    dashboardCategory.addEventListener("change", event => {
      dashboardLinkCategory = event.target.value;
      dashboardLinkPage = 1;
      render();
    });
  }
  const dashboardStatus = document.getElementById("dashboardLinkStatus");
  if (dashboardStatus) {
    dashboardStatus.addEventListener("change", event => {
      dashboardLinkStatus = event.target.value;
      dashboardLinkPage = 1;
      render();
    });
  }
  const submissionSearch = document.getElementById("dashboardSubmissionSearch");
  if (submissionSearch) {
    submissionSearch.addEventListener("input", event => {
      dashboardSubmissionSearch = event.target.value;
      render();
      const next = document.getElementById("dashboardSubmissionSearch");
      if (next) {
        next.focus();
        next.setSelectionRange(dashboardSubmissionSearch.length, dashboardSubmissionSearch.length);
      }
    });
  }
  [["dashboardAssignmentFilter", value => dashboardAssignmentFilter = value], ["dashboardGradeFilter", value => dashboardGradeFilter = value], ["dashboardSubmissionStatus", value => dashboardSubmissionStatus = value]].forEach(([id, setValue]) => {
    const control = document.getElementById(id);
    if (control) control.addEventListener("change", event => { setValue(event.target.value); selectedSubmissionId = ""; render(); });
  });
  const gradebookSearch = document.getElementById("dashboardGradebookSearch");
  if (gradebookSearch) {
    gradebookSearch.addEventListener("input", event => {
      dashboardGradebookSearch = event.target.value;
      render();
      const next = document.getElementById("dashboardGradebookSearch");
      if (next) {
        next.focus();
        next.setSelectionRange(dashboardGradebookSearch.length, dashboardGradebookSearch.length);
      }
    });
  }
  const gradebookAssignment = document.getElementById("dashboardGradebookAssignment");
  if (gradebookAssignment) {
    gradebookAssignment.addEventListener("change", event => {
      dashboardGradebookAssignment = event.target.value;
      render();
    });
  }
  attachStudentRequestForm();
  attachStudentSpotlightForm();
  attachStudentSpotlightSearch();
  attachSpotlightDashboardSearch();
  attachStudentSpotlightFolderSearch();
  attachCategoryLinkSearch();
  attachThreadForm();
  attachReplyForm();
  attachForumProfileEditor();
  window.LaunchpadScenes.attach(authSession, homeProfileVideo, session => {
    if (!isSignedIn() || authSession.role !== session.role || authSession.email !== session.email) return;
    authSession = session;
    render();
  });
  hydrateOfficeSubmissionPreviews();
  startCalendarClock();
  startClassTimerClock();
  if (screen.name === "coltRun") startColtRunGame();
  const studentLoginForm = document.getElementById("studentLoginForm");
  if (studentLoginForm) {
    studentLoginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = document.getElementById("authStatus");
      try {
        const result = await sharedBackend.loginStudent(
          document.getElementById("studentLoginEmail").value,
          document.getElementById("studentLoginPassword").value
        );
        changeAuthSession(result.session);
        authMessage = "";
        await loadSharedState(false);
        setScreen({ name: "home" });
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  const studentRegisterForm = document.getElementById("studentRegisterForm");
  if (studentRegisterForm) {
    studentRegisterForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = document.getElementById("authStatus");
      const password = document.getElementById("studentRegisterPassword").value;
      const confirmation = document.getElementById("studentRegisterPasswordConfirm").value;
      if (password !== confirmation) {
        status.textContent = "The password entries do not match.";
        status.classList.add("error");
        return;
      }
      try {
        const result = await sharedBackend.registerStudent({
          email: document.getElementById("studentRegisterEmail").value,
          activationCode: document.getElementById("studentActivationCode").value,
          name: document.getElementById("studentRegisterName").value,
          grade: document.getElementById("studentRegisterGrade").value,
          password
        });
        changeAuthSession(result.session);
        authMessage = "";
        await loadSharedState(false);
        setScreen({ name: "home" });
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  const pinForm = document.getElementById("pinForm");
  if (pinForm) {
    pinForm.addEventListener("submit", async event => {
      event.preventDefault();
      const input = document.getElementById("pinInput");
      const error = document.getElementById("pinError");
      try {
        const result = await sharedBackend.teacherLogin(input.value);
        changeAuthSession(result.session);
        await loadSharedState(false);
        await loadApprovedStudents();
        openTeacherDashboard();
      } catch (loginError) {
        error.textContent = loginError.message;
      }
    });
  }

  const approvedStudentImportForm = document.getElementById("approvedStudentImportForm");
  if (approvedStudentImportForm) {
    approvedStudentImportForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = document.getElementById("approvedStudentStatus");
      const emails = document.getElementById("approvedStudentEmails").value;
      try {
        const result = await sharedBackend.importApprovedStudents(emails);
        approvedStudents = result.students || [];
        activationCodeResults = result.activationCodes || [];
        status.textContent = `${result.added} added. ${result.total} students are now approved.`;
        status.classList.remove("error");
        document.getElementById("approvedStudentEmails").value = "";
        window.setTimeout(() => render(), 700);
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }

  const approvedStudentRosterFile = document.getElementById("approvedStudentRosterFile");
  if (approvedStudentRosterFile) {
    approvedStudentRosterFile.addEventListener("change", async event => {
      const status = document.getElementById("approvedStudentStatus");
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        const students = parseStudentRosterCsv(await file.text());
        const result = await sharedBackend.importApprovedStudents(students);
        approvedStudents = result.students || [];
        activationCodeResults = result.activationCodes || [];
        status.textContent = `${result.updated || 0} names updated. ${result.added || 0} new students added.`;
        status.classList.remove("error");
        window.setTimeout(() => render(), 900);
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
      } finally {
        event.target.value = "";
      }
    });
  }

  const bulkStudentPasswordFile = document.getElementById("bulkStudentPasswordFile");
  if (bulkStudentPasswordFile) {
    bulkStudentPasswordFile.addEventListener("change", async event => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        const students = parseStudentPasswordResetCsv(await file.text());
        const activatedMatches = students.filter(entry => approvedStudents.some(student => student.registered && student.email.toLowerCase() === entry.email.trim().toLowerCase())).length;
        const confirmed = window.confirm(`Reset passwords for ${activatedMatches} activated students from this list? Only exact email matches will be changed.`);
        if (!confirmed) return;
        bulkPasswordResetResult = { message: "Securely updating the listed student passwords..." };
        render();
        const result = await sharedBackend.setStudentPasswordsBulk(students);
        approvedStudents = result.students || approvedStudents;
        const skipped = result.results.filter(item => item.status !== "updated").length;
        bulkPasswordResetResult = {
          message: `${result.updated} student ${result.updated === 1 ? "password was" : "passwords were"} reset.${skipped ? ` ${skipped} ${skipped === 1 ? "entry was" : "entries were"} not changed.` : ""}`,
          results: result.results || []
        };
        render();
      } catch (error) {
        bulkPasswordResetResult = { error: true, message: error.message };
        render();
      } finally {
        event.target.value = "";
      }
    });
  }

  const websiteForm = document.getElementById("websiteForm");
  if (websiteForm) {
    websiteForm.addEventListener("submit", event => {
      event.preventDefault();
      const id = websiteForm.dataset.id;
      const next = {
        id: id || makeId(),
        title: document.getElementById("siteTitle").value.trim(),
        instruction: document.getElementById("siteInstruction").value.trim(),
        url: document.getElementById("siteUrl").value.trim(),
        category: document.getElementById("siteCategory").value,
        active: document.getElementById("siteActive").checked,
        todayChoice: false
      };
      const error = validateWebsite(next);
      document.getElementById("formError").textContent = error || "";
      if (error) return;
      saveLinks(id ? links.map(link => link.id === id ? next : link) : [...links, next]);
      setScreen({ name: "dashboard" });
    });
  }

  const classTimerForm = document.getElementById("classTimerForm");
  if (classTimerForm) {
    classTimerForm.addEventListener("submit", event => {
      event.preventDefault();
      const title = document.getElementById("classTimerTitle").value;
      const minutes = Math.max(1, Math.min(120, Number(document.getElementById("classTimerMinutes").value) || 10));
      const durationSeconds = minutes * 60;
      saveClassTimer({
        title,
        status: "running",
        durationSeconds,
        remainingSeconds: durationSeconds,
        endAt: new Date(Date.now() + durationSeconds * 1000).toISOString(),
        updatedAt: new Date().toISOString()
      });
    });
  }

  const changePinForm = document.getElementById("changePinForm");
  if (changePinForm) {
    changePinForm.addEventListener("submit", async event => {
      event.preventDefault();
      const pin = document.getElementById("newPin").value.replace(/\D/g, "");
      const confirm = document.getElementById("confirmPin").value.replace(/\D/g, "");
      const error = document.getElementById("pinChangeError");
      if (pin.length < 6) error.textContent = "Use at least six digits.";
      else if (pin !== confirm) error.textContent = "The PIN entries do not match.";
      else {
        try {
          await sharedBackend.changeTeacherPin(pin);
          setScreen({ name: "dashboard" });
        } catch (saveError) {
          error.textContent = saveError.message;
        }
      }
    });
  }

  const assignmentEditorForm = document.getElementById("assignmentEditorForm");
  if (assignmentEditorForm) {
    const assignmentAttachmentFile = document.getElementById("assignmentAttachmentFile");
    if (assignmentAttachmentFile) {
      assignmentAttachmentFile.addEventListener("change", () => {
        const file = assignmentAttachmentFile.files && assignmentAttachmentFile.files[0];
        const display = document.getElementById("selectedAssignmentAttachment");
        if (display) {
          display.textContent = file ? `${file.name} • ${formatFileSize(file.size)}` : "No replacement file selected.";
          display.classList.toggle("has-file", Boolean(file));
        }
        const remove = document.getElementById("assignmentRemoveAttachment");
        if (remove && file) remove.checked = false;
      });
    }
    assignmentEditorForm.addEventListener("submit", async event => {
      event.preventDefault();
      const status = document.getElementById("assignmentEditorMessage");
      const grades = [...assignmentEditorForm.querySelectorAll('input[name="assignmentGrade"]:checked')].map(input => input.value);
      const types = [...assignmentEditorForm.querySelectorAll('input[name="assignmentFileType"]:checked')].flatMap(input => input.value === ".jpg" ? [".jpg", ".jpeg"] : [input.value]);
      const dueDate = document.getElementById("assignmentDueDate").value;
      const dueTime = document.getElementById("assignmentDueTime").value;
      if ((dueDate && !dueTime) || (!dueDate && dueTime)) {
        status.textContent = "Choose both a due date and a due time, or leave both blank.";
        status.classList.add("error");
        return;
      }
      const assignment = {
        title: document.getElementById("assignmentTitle").value.trim(),
        instructions: document.getElementById("assignmentInstructions").value.trim(),
        grades,
        dueAt: dueDate && dueTime ? new Date(`${dueDate}T${dueTime}:00`).toISOString() : "",
        acceptedTypes: types,
        maxFileSizeMb: Number(document.getElementById("assignmentMaxSize").value),
        allowResubmissions: document.getElementById("assignmentResubmissions").checked,
        status: document.getElementById("assignmentStatus").value
      };
      if (!assignment.title) {
        status.textContent = "Please add an assignment title.";
        status.classList.add("error");
        return;
      }
      if (!assignment.grades.length) {
        status.textContent = "Choose at least one grade level.";
        status.classList.add("error");
        return;
      }
      if (!assignment.acceptedTypes.length) {
        status.textContent = "Choose at least one accepted file type.";
        status.classList.add("error");
        return;
      }
      const button = assignmentEditorForm.querySelector('button[type="submit"]');
      const attachmentFile = assignmentAttachmentFile && assignmentAttachmentFile.files && assignmentAttachmentFile.files[0];
      if (attachmentFile && attachmentFile.size > 20 * 1024 * 1024) {
        status.textContent = "Choose an assignment file that is 20 MB or smaller.";
        status.classList.add("error");
        return;
      }
      button.disabled = true;
      try {
        const id = assignmentEditorForm.dataset.id;
        let result = id ? await sharedBackend.updateAssignment(id, assignment) : await sharedBackend.createAssignment(assignment);
        const savedId = result.assignment && result.assignment.id;
        if (attachmentFile && savedId) {
          button.textContent = "Uploading Assignment File…";
          const savedAssignmentResult = result;
          try {
            result = await sharedBackend.uploadAssignmentAttachment(savedId, attachmentFile);
          } catch (uploadError) {
            assignments = normalizeAssignments(savedAssignmentResult.assignments);
            assignmentEditorId = savedId;
            assignmentEditorForm.dataset.id = savedId;
            status.textContent = `The assignment was saved, but the file was not attached: ${uploadError.message}`;
            status.classList.add("error");
            button.disabled = false;
            button.textContent = "Save Assignment";
            return;
          }
        } else if (savedId && document.getElementById("assignmentRemoveAttachment")?.checked) {
          result = await sharedBackend.removeAssignmentAttachment(savedId);
        }
        assignments = normalizeAssignments(result.assignments);
        submissions = normalizeSubmissions(result.submissions);
        replacingAssignmentId = "";
        assignmentEditorId = "";
        render();
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
        button.disabled = false;
      }
    });
  }

  const studentSubmissionFile = document.getElementById("studentSubmissionFile");
  if (studentSubmissionFile) {
    const removeStudentSubmissionFile = document.getElementById("removeStudentSubmissionFile");
    let studentFilePreviewVersion = 0;
    const clearSelectedStudentFile = () => {
      studentFilePreviewVersion += 1;
      studentSubmissionFile.value = "";
      const display = document.getElementById("selectedSubmissionFile");
      const preview = document.getElementById("studentPreSubmitPreview");
      if (display) {
        display.textContent = "No file selected";
        display.classList.remove("has-file");
      }
      if (removeStudentSubmissionFile) removeStudentSubmissionFile.hidden = true;
      if (studentPreviewObjectUrl) {
        URL.revokeObjectURL(studentPreviewObjectUrl);
        studentPreviewObjectUrl = "";
      }
      if (preview) {
        preview.replaceChildren();
        preview.hidden = true;
      }
    };
    if (removeStudentSubmissionFile) {
      removeStudentSubmissionFile.addEventListener("click", clearSelectedStudentFile);
    }
    studentSubmissionFile.addEventListener("change", async () => {
      const previewVersion = ++studentFilePreviewVersion;
      const file = studentSubmissionFile.files && studentSubmissionFile.files[0];
      const display = document.getElementById("selectedSubmissionFile");
      const preview = document.getElementById("studentPreSubmitPreview");
      display.textContent = file ? `${file.name} • ${formatFileSize(file.size)}` : "No file selected";
      display.classList.toggle("has-file", Boolean(file));
      if (removeStudentSubmissionFile) removeStudentSubmissionFile.hidden = !file;
      if (studentPreviewObjectUrl) {
        URL.revokeObjectURL(studentPreviewObjectUrl);
        studentPreviewObjectUrl = "";
      }
      if (!preview || !file) {
        if (preview) preview.hidden = true;
        return;
      }
      preview.hidden = false;
      preview.innerHTML = `<div class="office-preview-message"><strong>Preparing preview…</strong><p>Your file has not been submitted.</p></div>`;
      const extension = `.${file.name.split(".").pop().toLowerCase()}`;
      try {
        if ([".png", ".jpg", ".jpeg", ".webp"].includes(extension)) {
          studentPreviewObjectUrl = URL.createObjectURL(file);
          preview.innerHTML = `<img class="submission-preview-image" src="${studentPreviewObjectUrl}" alt="Preview of ${escapeHtml(file.name)}">`;
        } else if (extension === ".pdf") {
          studentPreviewObjectUrl = URL.createObjectURL(file);
          preview.innerHTML = `<iframe class="submission-preview-frame" src="${studentPreviewObjectUrl}" title="Preview of ${escapeHtml(file.name)}"></iframe>`;
        } else if (extension === ".txt") {
          preview.innerHTML = `<pre class="text-file-preview">${escapeHtml((await file.text()).slice(0, 180000))}</pre>`;
        } else if (extension === ".docx") {
          await renderFaithfulDocxPreview(file, preview, file.name);
        } else if ([".doc", ".ppt", ".pptx"].includes(extension)) {
          const payload = await sharedBackend.previewSubmissionFile(file);
          if (studentSubmissionFile.files && studentSubmissionFile.files[0] === file) preview.innerHTML = renderOfficePreviewPayload(payload);
        } else {
          preview.innerHTML = `<div class="office-preview-message"><strong>${escapeHtml(file.name)}</strong><p>A preview is not available for this file type.</p></div>`;
        }
      } catch (error) {
        preview.innerHTML = `<div class="office-preview-message"><strong>Preview unavailable</strong><p>${escapeHtml(error.message)}</p></div>`;
      }
      if (previewVersion !== studentFilePreviewVersion) {
        preview.replaceChildren();
        preview.hidden = true;
      }
    });
  }
  const studentSubmissionForm = document.getElementById("studentSubmissionForm");
  if (studentSubmissionForm) {
    studentSubmissionForm.addEventListener("submit", async event => {
      event.preventDefault();
      const file = studentSubmissionFile && studentSubmissionFile.files && studentSubmissionFile.files[0];
      const message = document.getElementById("studentSubmissionMessage");
      if (!file) {
        message.textContent = "Please choose a file first.";
        message.classList.add("error");
        return;
      }
      const assignment = assignments.find(item => item.id === studentSubmissionForm.dataset.assignmentId);
      if (assignment && file.size > assignment.maxFileSizeMb * 1024 * 1024) {
        message.textContent = `Choose a file smaller than ${assignment.maxFileSizeMb} MB.`;
        message.classList.add("error");
        return;
      }
      const button = studentSubmissionForm.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Uploading…";
      message.textContent = "Uploading your work securely…";
      message.classList.remove("error");
      try {
        const result = await sharedBackend.submitAssignment(studentSubmissionForm.dataset.assignmentId, file, document.getElementById("studentSubmissionNote").value.trim());
        assignments = normalizeAssignments(result.assignments);
        submissions = normalizeSubmissions(result.submissions);
        replacingAssignmentId = "";
        assignmentView = "submitted";
        message.textContent = "Submitted to Mr. Nieves.";
        render();
      } catch (error) {
        message.textContent = error.message;
        message.classList.add("error");
        button.disabled = false;
        button.textContent = "Submit to Mr. Nieves";
      }
    });
  }

  const studentLinkSubmissionForm = document.getElementById("studentLinkSubmissionForm");
  if (studentLinkSubmissionForm) {
    studentLinkSubmissionForm.addEventListener("submit", async event => {
      event.preventDefault();
      const message = document.getElementById("studentLinkSubmissionMessage");
      const button = studentLinkSubmissionForm.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Submitting…";
      try {
        const result = await sharedBackend.submitAssignmentLink(studentLinkSubmissionForm.dataset.assignmentId, {
          projectTitle: document.getElementById("studentProjectTitle").value.trim(),
          projectUrl: document.getElementById("studentProjectUrl").value.trim(),
          note: document.getElementById("studentProjectNote").value.trim()
        });
        assignments = normalizeAssignments(result.assignments);
        submissions = normalizeSubmissions(result.submissions);
        replacingAssignmentId = "";
        assignmentView = "submitted";
        render();
      } catch (error) {
        message.textContent = error.message;
        message.classList.add("error");
        button.disabled = false;
        button.textContent = "Submit Link to Mr. Nieves";
      }
    });
  }

  const submissionReviewForm = document.getElementById("submissionReviewForm");
  if (submissionReviewForm) {
    submissionReviewForm.addEventListener("submit", async event => {
      event.preventDefault();
      const button = event.submitter;
      const status = document.getElementById("submissionReviewMessage");
      try {
        const result = await sharedBackend.reviewSubmission(submissionReviewForm.dataset.id, {
          status: button && button.value === "returned" ? "returned" : "reviewed",
          feedback: document.getElementById("submissionFeedback").value.trim()
        });
        assignments = normalizeAssignments(result.assignments);
        submissions = normalizeSubmissions(result.submissions);
        status.textContent = button && button.value === "returned" ? "Returned to the student." : "Marked as reviewed.";
        render();
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
      }
    });
  }
}

function startClassTimerClock() {
  if (classTimerClock) {
    clearInterval(classTimerClock);
    classTimerClock = null;
  }
  const display = document.getElementById("classTimerDisplay");
  if (!display) return;

  const update = () => {
    const remaining = getClassTimerRemaining(classTimer);
    const ended = classTimer.status === "ended" || remaining <= 0;
    display.textContent = ended ? "Time is up" : formatTimerSeconds(remaining);
    const badge = display.closest(".class-timer-badge");
    if (badge) badge.classList.toggle("is-ended", ended);
    if (classTimer.status === "running" && ended) {
      saveClassTimer({ ...classTimer, status: "ended", remainingSeconds: 0, endAt: "", updatedAt: new Date().toISOString() }, false);
      if (classTimerClock) {
        clearInterval(classTimerClock);
        classTimerClock = null;
      }
    }
  };

  update();
  if (classTimer.status === "running") classTimerClock = window.setInterval(update, 1000);
}

function startCalendarClock() {
  if (clockTimer) {
    clearInterval(clockTimer);
    clockTimer = null;
  }
  const day = document.getElementById("calendarDay");
  const date = document.getElementById("calendarDate");
  const year = document.getElementById("calendarYear");
  const time = document.getElementById("calendarTime");
  if (!day || !date || !year || !time) return;

  const update = () => {
    const now = new Date();
    const monthName = new Intl.DateTimeFormat([], { month: "long" }).format(now);
    day.textContent = new Intl.DateTimeFormat([], { weekday: "long" }).format(now);
    date.textContent = `${monthName} ${now.getDate()}`;
    date.classList.toggle("is-long-month", monthName.length >= 9);
    year.textContent = new Intl.DateTimeFormat([], { year: "numeric" }).format(now);
    time.textContent = new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(now);
  };
  update();
  clockTimer = window.setInterval(update, 1000);
}

function attachStudentRequestForm() {
  const requestForm = document.getElementById("studentRequestForm");
  if (!requestForm || requestForm.dataset.ready === "true") return;
  requestForm.dataset.ready = "true";
  requestForm.addEventListener("submit", event => {
    event.preventDefault();
    const request = {
      id: makeId(),
      studentName: authSession.name,
      grade: document.getElementById("requestGrade").value.trim(),
      feedbackType: document.getElementById("requestFeedbackType").value,
      websiteName: document.getElementById("requestWebsiteName").value.trim(),
      createdAt: new Date().toISOString()
    };
    const message = document.getElementById("studentRequestMessage");
    const error = validateWebsiteRequest(request);
    if (error) {
      message.textContent = error;
      message.classList.add("error");
      return;
    }
    saveWebsiteRequests([request, ...websiteRequests], false);
    requestForm.reset();
    message.textContent = "Feedback sent to Teacher Dashboard.";
    message.classList.remove("error");
  });
}

function showCornerRevision(status, result, form) {
  const feedback = result?.feedback;
  form.dataset.revision = result?.moderationStatus === "blocked" ? "true" : "";
  if (!feedback || result.moderationStatus !== "blocked") return;
  status.replaceChildren();
  const add = (tag, text) => {
    const element = document.createElement(tag);
    element.textContent = text;
    status.appendChild(element);
  };
  add("strong", `Private • ${feedback.heading}`);
  add("p", result.message);
  if (feedback.excerpt) add("blockquote", feedback.excerpt);
  for (const issue of feedback.issues || []) {
    add("p", issue.why);
    add("p", `What to change: ${issue.fix}`);
  }
  if (feedback.teacherReview) add("p", "This safety concern was also sent privately to Mr. Nieves for review. It is not visible in the discussion.");
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "outline-btn";
  edit.textContent = feedback.retry ? "Return to My Draft" : "Edit My Post";
  edit.addEventListener("click", () => {
    const field = form.querySelector(feedback.field === "title" ? "#threadTitle" : "#threadBody, #replyMessage");
    if (!field) return;
    field.focus();
    const start = feedback.excerpt ? field.value.indexOf(feedback.excerpt) : -1;
    if (start >= 0) field.setSelectionRange(start, start + feedback.excerpt.length);
  });
  // Keep the editing action near the heading on small screens, above long guidance
  // and clear of the floating assistant launcher at the bottom of the viewport.
  status.insertBefore(edit, status.children[1] || null);
  status.tabIndex = -1;
  status.focus({ preventScroll: true });
  status.scrollIntoView({ block: "start", behavior: "smooth" });
}

function attachThreadForm() {
  const threadForm = document.getElementById("threadForm");
  if (!threadForm || threadForm.dataset.ready === "true") return;
  threadForm.dataset.ready = "true";
  threadForm.addEventListener("submit", async event => {
    event.preventDefault();
    const thread = {
      id: makeId(),
      studentName: authSession.name,
      grade: isTeacher() ? "Teacher" : authSession.grade,
      title: document.getElementById("threadTitle").value.trim(),
      body: document.getElementById("threadBody").value.trim(),
      grades: isTeacher()
        ? [...threadForm.querySelectorAll('input[name="threadGrade"]:checked')].map(input => input.value)
        : [String(authSession.grade || "")],
      createdAt: new Date().toISOString(),
      replies: []
    };
    const status = document.getElementById("threadStatus");
    const error = validateThreadTopic(thread);
    if (error) {
      status.textContent = error;
      status.classList.add("error");
      document.getElementById(!thread.title ? "threadTitle" : "threadBody").focus();
      return;
    }
    const button = threadForm.querySelector("button[type='submit']");
    button.disabled = true;
    button.textContent = "Checking...";
    status.textContent = "Colt Assistant is checking your message.";
    status.classList.remove("error", "pending", "success");
    try {
      const result = await sharedBackend.submitTopic(thread);
      classThreads = normalizeThreads(result && result.threads);
      pendingModeration = normalizePendingModeration(result && result.pendingModeration);
      status.textContent = result && result.message ? result.message : "Topic started.";
      showCornerRevision(status, result, threadForm);
      status.classList.toggle("error", result && result.moderationStatus === "blocked");
      status.classList.toggle("pending", result && result.moderationStatus === "needs_review");
      status.classList.toggle("success", result && result.moderationStatus === "approved");
      if (result && result.moderationStatus !== "blocked") {
        coltCornerTopicPage = 1;
        threadForm.reset();
        const activeGradeInput = threadForm.querySelector(`input[name="threadGrade"][value="${teacherColtCornerGrade}"]`);
        if (activeGradeInput) activeGradeInput.checked = true;
      }
      if (result && result.moderationStatus === "blocked" && !result.feedback) document.getElementById("threadBody").focus();
      const list = document.querySelector(".thread-list");
      if (list) list.outerHTML = renderThreadTable(visibleColtCornerThreads());
    } catch (submissionError) {
      status.textContent = submissionError.message;
      status.classList.add("error");
      document.getElementById("threadBody").focus();
    } finally {
      button.disabled = false;
      button.textContent = threadForm.dataset.revision === "true" ? "Check Again & Post" : "Start Topic";
    }
  });
}

function applyStudentSpotlightSearch() {
  const input = document.getElementById("studentSpotlightSearch");
  if (!input) return;
  const query = String(spotlightSearchQuery || "").trim().toLowerCase();
  const cards = [...document.querySelectorAll(".student-spotlight-card[data-spotlight-search]")];
  const columns = window.innerWidth <= 620 ? 1 : window.innerWidth <= 900 ? 2 : 3;
  let matchCount = 0;
  cards.forEach(card => {
    const matches = !query || String(card.dataset.spotlightSearch || "").includes(query);
    card.hidden = !matches;
    if (matches && matchCount < columns) {
      const image = card.querySelector("figure img");
      if (image) {
        image.fetchPriority = "high";
        image.loading = "eager";
      }
    }
    if (matches) matchCount += 1;
  });
  const status = document.getElementById("studentSpotlightSearchStatus");
  if (status) status.textContent = query
    ? `${matchCount} matching ${matchCount === 1 ? "project" : "projects"}.`
    : `${cards.length} featured ${cards.length === 1 ? "project" : "projects"}.`;
  const empty = document.getElementById("studentSpotlightSearchEmpty");
  if (empty) empty.hidden = !query || matchCount > 0;
}

function attachStudentSpotlightSearch() {
  const input = document.getElementById("studentSpotlightSearch");
  if (!input || input.dataset.ready === "true") return;
  input.dataset.ready = "true";
  input.addEventListener("input", event => {
    spotlightSearchQuery = event.target.value;
    applyStudentSpotlightSearch();
  });
  applyStudentSpotlightSearch();
}

function applySpotlightDashboardSearch() {
  const input = document.getElementById("spotlightDashboardSearch");
  if (!input) return;
  const query = String(spotlightDashboardSearchQuery || "").trim().toLowerCase();
  const cards = [...document.querySelectorAll(".spotlight-dashboard-card[data-dashboard-spotlight-search]")];
  let matchCount = 0;
  cards.forEach(card => {
    const matches = !query || String(card.dataset.dashboardSpotlightSearch || "").includes(query);
    card.hidden = !matches;
    if (matches) matchCount += 1;
  });
  const status = document.getElementById("spotlightDashboardSearchStatus");
  if (status) status.textContent = query
    ? `${matchCount} matching ${matchCount === 1 ? "project" : "projects"}.`
    : `${cards.length} featured ${cards.length === 1 ? "project" : "projects"}.`;
  const empty = document.getElementById("spotlightDashboardSearchEmpty");
  if (empty) empty.hidden = !query || matchCount > 0;
}

function attachSpotlightDashboardSearch() {
  const input = document.getElementById("spotlightDashboardSearch");
  if (!input || input.dataset.ready === "true") return;
  input.dataset.ready = "true";
  input.addEventListener("input", event => {
    spotlightDashboardSearchQuery = event.target.value;
    applySpotlightDashboardSearch();
  });
  applySpotlightDashboardSearch();
}

function applyStudentSpotlightFolderSearch() {
  const input = document.getElementById("studentSpotlightFolderSearch");
  if (!input) return;
  const query = String(spotlightFolderSearchQuery || "").trim().toLowerCase();
  const folders = [...document.querySelectorAll(".student-spotlight-folder[data-spotlight-folder-search]")];
  let matchCount = 0;
  folders.forEach(folder => {
    const matches = !query || String(folder.dataset.spotlightFolderSearch || "").includes(query);
    folder.hidden = !matches;
    if (matches) matchCount += 1;
  });
  const status = document.getElementById("studentSpotlightFolderSearchStatus");
  if (status) status.textContent = query
    ? `${matchCount} matching ${matchCount === 1 ? "folder" : "folders"}.`
    : `${folders.length} ${folders.length === 1 ? "folder" : "folders"}.`;
  const empty = document.getElementById("studentSpotlightFolderSearchEmpty");
  if (empty) empty.hidden = !query || matchCount > 0;
}

function attachStudentSpotlightFolderSearch() {
  const input = document.getElementById("studentSpotlightFolderSearch");
  if (!input || input.dataset.ready === "true") return;
  input.dataset.ready = "true";
  input.addEventListener("input", event => {
    spotlightFolderSearchQuery = event.target.value;
    applyStudentSpotlightFolderSearch();
  });
  applyStudentSpotlightFolderSearch();
}

function applyCategoryLinkSearch() {
  const input = document.getElementById("categoryLinkSearch");
  if (!input) return;
  const query = String(categorySearchQuery || "").trim().toLowerCase();
  const cards = [...document.querySelectorAll(".link-card[data-category-link-search]")];
  let matchCount = 0;
  cards.forEach(card => {
    const matches = !query || String(card.dataset.categoryLinkSearch || "").includes(query);
    card.hidden = !matches;
    if (matches) matchCount += 1;
  });
  const status = document.getElementById("categoryLinkSearchStatus");
  if (status) status.textContent = query
    ? `${matchCount} matching ${matchCount === 1 ? "website" : "websites"}.`
    : `${cards.length} ${cards.length === 1 ? "website" : "websites"}.`;
  const empty = document.getElementById("categoryLinkSearchEmpty");
  if (empty) empty.hidden = !query || matchCount > 0;
}

function attachCategoryLinkSearch() {
  const input = document.getElementById("categoryLinkSearch");
  if (!input || input.dataset.ready === "true") return;
  input.dataset.ready = "true";
  input.addEventListener("input", event => {
    categorySearchQuery = event.target.value;
    applyCategoryLinkSearch();
  });
  applyCategoryLinkSearch();
}

function attachStudentSpotlightForm() {
  const form = document.getElementById("studentSpotlightForm");
  if (!form || form.dataset.ready === "true") return;
  form.dataset.ready = "true";
  const studentSearch = document.getElementById("spotlightStudentSearch");
  const studentSelect = document.getElementById("spotlightStudent");
  const studentSearchStatus = document.getElementById("spotlightStudentSearchStatus");
  const manualStudentField = document.getElementById("spotlightManualStudentField");
  const manualStudentName = document.getElementById("spotlightManualStudentName");
  if (studentSearch && studentSelect) {
    const studentOptions = () => [...studentSelect.options].filter(option => option.value && option.value !== "manual-grade-3");
    const rosterUrl = "/api/student-spotlights/grade2-roster";
    const importFile = form.querySelector("#spotlightRosterImport");
    const rosterStatus = form.querySelector("#spotlightRosterStatus");
    function showRoster(rows) {
      const selected = studentSelect.value;
      studentSelect.querySelectorAll("[data-section-group],option[value^='roster-']").forEach(el => el.remove());
      for (const section of ["01", "02"]) {
        const group = document.createElement("optgroup");
        group.label = "2-Computer " + section + " A";
        group.dataset.sectionGroup = section;
        for (const row of rows.filter(row=>row.section===section)) {
          const option = new Option(row.name + " — Grade 2", "roster-" + row.id);
          option.dataset.studentSearch = (row.name + " grade 2 " + group.label).toLowerCase();
          group.append(option);
        }
        if (group.children.length) studentSelect.append(group);
      }
      studentSelect.value = selected;
      studentSearch.dispatchEvent(new Event("input"));
    }
    let rosterRevision = 0;
    sharedBackend.request(rosterUrl).then(result=>{
      if (!rosterRevision && form.isConnected) showRoster(result.students);
    }).catch(()=>{rosterStatus.textContent="The Grade 2 roster could not be loaded.";});
    importFile.onchange = async()=>{
      const file=importFile.files[0];
      if (!file) return;
      try {
        const students=JSON.parse(await file.text());
        const result=await sharedBackend.request(rosterUrl,{method:"POST",body:JSON.stringify({students})});
        rosterRevision++;
        showRoster(result.students);
        rosterStatus.textContent=result.students.length+" Grade 2 names available.";
      } catch(error) {rosterStatus.textContent=error.message;}
      importFile.value="";
    };
    const syncManualStudentField = () => {
      const manual = studentSelect.value === "manual-grade-3";
      if (manualStudentField) manualStudentField.hidden = !manual;
      if (manualStudentName) manualStudentName.required = manual;
    };
    studentSelect.addEventListener("change", syncManualStudentField);
    syncManualStudentField();
    studentSearch.addEventListener("input", () => {
      const query = studentSearch.value.trim().toLowerCase();
      let firstMatch = null;
      let matchCount = 0;
      studentOptions().forEach(option => {
        const matches = !query || String(option.dataset.studentSearch || option.textContent).includes(query);
        option.hidden = !matches;
        if (matches) {
          matchCount += 1;
          if (!firstMatch) firstMatch = option;
        }
      });
      const selectedOption = studentSelect.selectedOptions[0];
      if (query && (!selectedOption || !selectedOption.value || selectedOption.hidden)) {
        studentSelect.value = firstMatch ? firstMatch.value : "";
      }
      if (studentSearchStatus) {
        studentSearchStatus.textContent = query
          ? `${matchCount} matching student${matchCount === 1 ? "" : "s"}.`
          : `${studentOptions().length} students available.`;
      }
    });
  }
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const status = document.getElementById("studentSpotlightFormStatus");
    const file = form.elements.file.files && form.elements.file.files[0];
    const editing = form.dataset.id;
    const video = form.elements.video?.files[0];
    const removeVideo = form.elements.removeVideo?.checked;
    const projectUrl = form.elements.projectUrl.value.trim();
    const existing = editing ? studentSpotlights.find(item => item.id === editing) : null;
    status.classList.remove("error");
    if (file && file.size > 150 * 1024 * 1024) {
      status.textContent = "That file is larger than the 150 MB Spotlight limit.";
      status.classList.add("error");
      return;
    }
    if (video && (video.size > 150 * 1024 * 1024 || removeVideo)) {
      status.textContent = removeVideo ? "Choose either replace or remove video." : "Videos must be 150 MB or smaller.";
      status.classList.add("error");
      return;
    }
    if (!file && !projectUrl && !(existing && existing.hasMedia)) {
      status.textContent = "Upload an image, PDF, or PowerPoint, or add an approved project link.";
      status.classList.add("error");
      return;
    }
    const expiresValue = form.elements.expiresAt.value;
    const manualThirdGradeStudent = form.elements.studentEmail.value === "manual-grade-3";
    const payload = {
      spotlightRosterId: form.elements.studentEmail.value.startsWith("roster-") ? form.elements.studentEmail.value.slice(7) : "",
      studentEmail: manualThirdGradeStudent || form.elements.studentEmail.value.startsWith("roster-") ? "" : form.elements.studentEmail.value,
      studentName: manualThirdGradeStudent ? form.elements.manualStudentName.value.trim() : "",
      grade: manualThirdGradeStudent ? "3" : "",
      title: form.elements.title.value.trim(),
      collectionName: form.elements.collectionName.value.trim(),
      folderPreviewPosition: Number(form.elements.folderPreviewPosition.value) || 0,
      description: form.elements.description.value.trim(),
      displayNameStyle: form.elements.displayNameStyle.value,
      projectUrl,
      status: form.elements.status.value,
      expiresAt: expiresValue ? new Date(expiresValue).toISOString() : ""
    };
    const submit = form.querySelector("button[type='submit']");
    const desiredStatus = payload.status;
    const recoverableDraft = !editing && file
      ? studentSpotlights.find(item => item.status === "hidden"
        && !item.hasMedia
        && String(item.studentEmail || "").toLowerCase() === payload.studentEmail.toLowerCase()
        && (payload.studentEmail || (payload.spotlightRosterId ? item.spotlightRosterId === payload.spotlightRosterId : !item.spotlightRosterId && item.studentName === payload.studentName))
        && String(item.title || "").trim().toLowerCase() === payload.title.toLowerCase())
      : null;
    let createdId = "";
    submit.disabled = true;
    status.textContent = file ? "Saving and uploading the featured work…" : "Saving the featured work…";
    try {
      let result = editing
        ? await sharedBackend.updateStudentSpotlight(editing, payload)
        : recoverableDraft
          ? await sharedBackend.updateStudentSpotlight(recoverableDraft.id, { ...payload, status: "hidden" })
          : await sharedBackend.createStudentSpotlight(file ? { ...payload, status: "hidden" } : payload);
      if (!result || (!editing && !result.spotlight)) {
        throw new Error("Classroom Launchpad could not reach the spotlight server. Please try Publish Spotlight again.");
      }
      const id = editing || (recoverableDraft && recoverableDraft.id) || (result.spotlight && result.spotlight.id);
      createdId = editing ? "" : id;
      if (file && id) result = await sharedBackend.uploadStudentSpotlightFile(id, file);
      if (video) result = await sharedBackend.uploadStudentSpotlightFile(id, video, "video");
      else if (removeVideo) result = await sharedBackend.request(`/api/student-spotlights/${encodeURIComponent(id)}/video`, { method: "DELETE" });
      if (!editing && file && desiredStatus === "published") {
        result = await sharedBackend.updateStudentSpotlight(id, { status: "published" });
      }
      studentSpotlights = normalizeStudentSpotlights(result.studentSpotlights);
      spotlightEditorId = "";
      spotlightStatusMessage = editing ? "The spotlight was updated." : "The student work is now featured.";
      render();
    } catch (error) {
      if (createdId) {
        try {
          const cleanup = await sharedBackend.deleteStudentSpotlight(createdId);
          if (cleanup && cleanup.studentSpotlights) studentSpotlights = normalizeStudentSpotlights(cleanup.studentSpotlights);
        } catch {}
      }
      status.textContent = error.message;
      status.classList.add("error");
      submit.disabled = false;
    }
  });
}

function revealStudentSpotlightEditor() {
  requestAnimationFrame(() => {
    const editor = document.getElementById("studentSpotlightForm");
    if (!editor) return;
    editor.scrollIntoView({ behavior: "auto", block: "start" });
    const firstField = editor.querySelector("input, select, textarea");
    if (firstField) firstField.focus({ preventScroll: true });
  });
}

function attachReplyForm() {
  const replyForm = document.getElementById("replyForm");
  if (!replyForm || replyForm.dataset.ready === "true") return;
  replyForm.dataset.ready = "true";
  replyForm.addEventListener("submit", async event => {
    event.preventDefault();
    const reply = {
      id: makeId(),
      studentName: authSession.name,
      grade: isTeacher() ? "Teacher" : authSession.grade,
      message: document.getElementById("replyMessage").value.trim(),
      createdAt: new Date().toISOString()
    };
    const status = document.getElementById("replyStatus");
    const error = validateThreadReply(reply);
    if (error) {
      status.textContent = error;
      status.classList.add("error");
      document.getElementById("replyMessage").focus();
      return;
    }
    const threadId = replyForm.dataset.threadId;
    const button = replyForm.querySelector("button[type='submit']");
    button.disabled = true;
    button.textContent = "Checking...";
    status.textContent = "Colt Assistant is checking your reply.";
    status.classList.remove("error", "pending", "success");
    try {
      const result = await sharedBackend.submitReply(threadId, reply);
      classThreads = normalizeThreads(result && result.threads);
      pendingModeration = normalizePendingModeration(result && result.pendingModeration);
      status.textContent = result && result.message ? result.message : "Reply posted.";
      showCornerRevision(status, result, replyForm);
      status.classList.toggle("error", result && result.moderationStatus === "blocked");
      status.classList.toggle("pending", result && result.moderationStatus === "needs_review");
      status.classList.toggle("success", result && result.moderationStatus === "approved");
      if (result && result.moderationStatus !== "blocked") replyForm.reset();
      if (result && result.moderationStatus === "blocked" && !result.feedback) document.getElementById("replyMessage").focus();
      const updated = classThreads.find(thread => thread.id === threadId);
      const list = document.querySelector(".thread-reply-list");
      if (updated && list) {
        if (result?.moderationStatus === "approved") threadReplyPages.set(threadId, Math.max(1, Math.ceil(getThreadReplies(updated).length / THREAD_REPLIES_PER_PAGE)));
        list.innerHTML = renderThreadReplyList(updated);
        refreshThreadReplyTopPager(updated);
        markVisibleColtCornerTopicsSeen();
        const count = document.querySelector(".forum-thread-titlebar strong");
        if (count) count.textContent = `${getThreadReplies(updated).length} ${getThreadReplies(updated).length === 1 ? "Reply" : "Replies"}`;
      }
    } catch (submissionError) {
      status.textContent = submissionError.message;
      status.classList.add("error");
      document.getElementById("replyMessage").focus();
    } finally {
      button.disabled = false;
      button.textContent = replyForm.dataset.revision === "true" ? "Check Again & Post" : "Post Reply";
    }
  });
}

function prepareForumProfileImage(file) {
  return new Promise((resolve, reject) => {
    const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
    if (!file || !allowedTypes.has(file.type)) {
      reject(new Error("Choose a JPG, PNG, or WebP image."));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("Choose an image smaller than 5 MB."));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const side = Math.min(image.naturalWidth, image.naturalHeight);
        if (!side) throw new Error("That image could not be read.");
        const sourceX = Math.max(0, (image.naturalWidth - side) / 2);
        const sourceY = Math.max(0, (image.naturalHeight - side) / 2);
        const canvas = document.createElement("canvas");
        canvas.width = 384;
        canvas.height = 384;
        const context = canvas.getContext("2d", { alpha: false });
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, sourceX, sourceY, side, side, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => {
          URL.revokeObjectURL(objectUrl);
          if (!blob) reject(new Error("That image could not be prepared."));
          else resolve(blob);
        }, "image/jpeg", 0.88);
      } catch (error) {
        URL.revokeObjectURL(objectUrl);
        reject(error);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("That image could not be read."));
    };
    image.src = objectUrl;
  });
}

function openMyProfile() {
  if (!isSignedIn()) { setScreen({ name: "login" }); return; }
  if (document.getElementById("myProfileDialog")) return;
  const opener = document.activeElement?.closest(".header-account-menu")?.querySelector("summary") || document.activeElement;
  const existing = document.querySelector(".forum-profile-editor");
  const placeholder = document.createComment("profile editor location");
  const dialog = document.createElement("dialog");
  dialog.id = "myProfileDialog";
  dialog.className = "launch-scene-dialog profile-tool-dialog";
  dialog.setAttribute("aria-labelledby", "myProfileTitle");
  dialog.innerHTML = '<div class="launch-scene-dialog-heading"><h2 id="myProfileTitle">My Profile</h2><button type="button" class="outline-btn" data-close-profile aria-label="Close profile">✕</button></div><div class="profile-popup-content"></div>';
  const content = dialog.querySelector(".profile-popup-content");
  if (existing) { existing.replaceWith(placeholder); content.append(existing); }
  else content.innerHTML = renderForumProfileEditor();
  // Rebind a fresh editor so all lookups and save refreshes stay inside this popup.
  content.innerHTML = renderForumProfileEditor();
  document.body.append(dialog);
  dialog.querySelector("[data-close-profile]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    dialog.remove();
    if (placeholder.isConnected) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = renderForumProfileEditor();
      placeholder.replaceWith(wrapper.firstElementChild);
      attachForumProfileEditor();
    }
    if (opener?.isConnected) opener.focus();
  }, { once: true });
  dialog.showModal();
  attachForumProfileEditor(dialog);
}
function attachForumProfileEditor(root = document) {
  const refresh = () => {
    if (root instanceof HTMLDialogElement && root.open) {
      root.querySelector('.profile-popup-content').innerHTML = renderForumProfileEditor();
      attachForumProfileEditor(root);
    } else render();
  };
  const input = root.querySelector("#" + "forumProfileImage");
  if (!input || input.dataset.ready === "true") return;
  input.dataset.ready = "true";
  root.querySelector('#changeNameStyle')?.addEventListener('click', () => window.ProfileNameStyles.open({
    selected: authSession.nameStyle,
    name: authSession.name || 'Student',
    avatar: renderForumAvatar(authSession.name, authSession.avatarUrl, '', authSession.profileFrame),
    role: forumRoleLabel(authSession.role === 'teacher' ? 'teacher' : authSession.grade),
    save: nameStyle => sharedBackend.request('/api/profile-name-style', {method:'POST', body:JSON.stringify({nameStyle})}),
    onSave: result => {authSession=result.session;classThreads=normalizeThreads(result.threads);profileAvatarMessage='Name style saved!';refresh();}
  }));
  root.querySelector("#" + "changeProfileBanner")?.addEventListener("click", () => window.ProfileBanners.open({
    selected: authSession.profileBanner,
    avatar: renderForumAvatar(authSession.name, authSession.avatarUrl, "forum-profile-preview", authSession.profileFrame),
    name: escapeHtml(authSession.name || "Student"),
    role: escapeHtml(forumRoleLabel(authSession.role === "teacher" ? "teacher" : authSession.grade)),
    save: profileBanner => sharedBackend.request("/api/profile-banner", { method: "POST", body: JSON.stringify({ profileBanner }) }),
    onSave: result => { authSession = result.session; classThreads = normalizeThreads(result.threads); profileAvatarMessage = "Profile banner saved!"; refresh(); }
  }));
  let selectedFrame = normalizeProfileFrame(authSession.profileFrame);
  const saveFrame = root.querySelector("#" + "saveProfileFrame");
  const frameButtons = [...root.querySelectorAll("[data-profile-frame]")];
  const framePageSize = 8;
  let framePage = Math.floor(Math.max(0, frameButtons.findIndex(b => b.dataset.profileFrame === selectedFrame)) / framePageSize);
  const framePages = Math.ceil(frameButtons.length / framePageSize);
  const pager = document.createElement('nav');
  pager.className = 'profile-picker-pages';
  pager.setAttribute('aria-label', 'Profile frame pages');
  root.querySelector('.profile-frame-options').after(pager);
  const showFramePage = () => {
    frameButtons.forEach((button, index) => { button.hidden = Math.floor(index / framePageSize) !== framePage; });
    pager.innerHTML = `<button type="button" class="outline-btn" data-frame-page="-1" ${framePage === 0 ? 'disabled' : ''}>Previous</button><span role="status">Page ${framePage + 1} of ${framePages}</span><button type="button" class="outline-btn" data-frame-page="1" ${framePage === framePages - 1 ? 'disabled' : ''}>Next</button>`;
  };
  pager.addEventListener('click', event => {
    const button = event.target.closest('[data-frame-page]');
    if (!button || button.disabled) return;
    framePage = Math.max(0, Math.min(framePages - 1, framePage + Number(button.dataset.framePage)));
    showFramePage();
    frameButtons[framePage * framePageSize]?.focus({preventScroll:true});
  });
  showFramePage();
  frameButtons.forEach(button => button.addEventListener("click", () => {
    selectedFrame = button.dataset.profileFrame;
    frameButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    root.querySelector("#" + "profileFramePreview").innerHTML = renderForumAvatar(authSession.name, authSession.avatarUrl, "forum-profile-preview", selectedFrame);
    root.querySelector("#" + "profileFrameSelection").textContent = `${PROFILE_FRAMES.find(([id]) => id === selectedFrame)[1]} selected`;
    saveFrame.disabled = selectedFrame === normalizeProfileFrame(authSession.profileFrame);
  }));
  saveFrame.addEventListener("click", async () => {
    const status = root.querySelector("#" + "forumProfileStatus");
    saveFrame.disabled = true;
    frameButtons.forEach(button => { button.disabled = true; });
    status.textContent = "Saving your frame...";
    status.classList.remove("error", "success");
    try {
      const result = await sharedBackend.request("/api/profile-frame", { method: "POST", body: JSON.stringify({ profileFrame: selectedFrame }) });
      authSession = result.session;
      classThreads = normalizeThreads(result.threads);
      profileAvatarMessage = "Profile frame saved!";
      refresh();
    } catch (error) {
      status.textContent = error.message;
      status.classList.add("error");
      saveFrame.disabled = false;
      frameButtons.forEach(button => { button.disabled = false; });
    }
  });
  input.addEventListener("change", async () => {
    const status = root.querySelector("#" + "forumProfileStatus");
    const file = input.files && input.files[0];
    if (!file) return;
    profileAvatarMessage = "";
    status.textContent = "Preparing your profile picture...";
    status.classList.remove("error", "success");
    input.disabled = true;
    try {
      const avatar = await prepareForumProfileImage(file);
      const result = await sharedBackend.uploadProfileAvatar(avatar);
      authSession = result && result.session ? result.session : authSession;
      classThreads = normalizeThreads(result && result.threads);
      profileAvatarMessage = "Profile picture saved.";
      refresh();
    } catch (error) {
      status.textContent = error.message;
      status.classList.add("error");
      input.value = "";
      input.disabled = false;
    }
  });
  const remove = root.querySelector("#" + "removeForumProfileImage");
  if (remove) {
    remove.addEventListener("click", async () => {
      const status = root.querySelector("#" + "forumProfileStatus");
      remove.disabled = true;
      status.textContent = "Removing profile picture...";
      status.classList.remove("error", "success");
      try {
        const result = await sharedBackend.removeProfileAvatar();
        authSession = result && result.session ? result.session : authSession;
        classThreads = normalizeThreads(result && result.threads);
        profileAvatarMessage = "Profile picture removed.";
        refresh();
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("error");
        remove.disabled = false;
      }
    });
  }
}
function validateThreadTopic(thread) {
  if (!isSignedIn()) return "Please log in with your approved Classroom Launchpad account.";
  if (postingBlocked) return "Posting is unavailable. Please check with Mr. Nieves.";
  if (!thread.studentName) return "Please add your name.";
  if (!thread.grade) return "Please add your grade.";
  if (!thread.title) return "Please add a topic title.";
  if (!thread.body) return "Please write the first post.";
  if (isTeacher() && (!Array.isArray(thread.grades) || !thread.grades.length)) return "Choose at least one grade for this topic.";
  if (thread.title.length > 80) return "Keep the title under 80 characters.";
  if (thread.body.length > 360) return "Keep the first post under 360 characters.";
  if (isStudentMuted(thread.studentName)) return "Posting is unavailable. Please check with Mr. Nieves.";
  return "";
}

function validateThreadReply(reply) {
  if (!isSignedIn()) return "Please log in with your approved Classroom Launchpad account.";
  if (postingBlocked) return "Replying is unavailable. Please check with Mr. Nieves.";
  if (!reply.studentName) return "Please add your name.";
  if (!reply.grade) return "Please add your grade.";
  if (!reply.message) return "Please type a reply.";
  if (reply.message.length > 320) return "Keep your reply under 320 characters.";
  if (isStudentMuted(reply.studentName)) return "Replying is unavailable. Please check with Mr. Nieves.";
  return "";
}

function validateWebsiteRequest(request) {
  if (!request.studentName) return "Please add your name.";
  if (!request.grade) return "Please add your grade.";
  if (!LAUNCHPAD_FEEDBACK_TYPES.includes(request.feedbackType)) return "Please choose a feedback type.";
  if (!request.websiteName) return "Please describe the website, feature, or issue.";
  return "";
}

function validateWebsite(link) {
  if (!link.title) return "Website title is required.";
  if (!link.instruction) return "Teacher instruction is required.";
  if (!link.url) return "Website URL is required.";
  if (link.url === COLT_RUN_URL) return "";
  try {
    const parsed = new URL(link.url);
    if (!["http:", "https:"].includes(parsed.protocol)) return "Enter a valid http or https URL.";
  } catch {
    return "Enter a valid http or https URL.";
  }
  return "";
}

app.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  if (image.dataset.spotlightOriginal) {
    const original = image.dataset.spotlightOriginal;
    delete image.dataset.spotlightOriginal;
    image.src = original;
    return;
  }
  if (!image.classList.contains("spotlight-google-slides-thumbnail")) return;
  const artwork = image.parentElement;
  if (!artwork) return;
  artwork.innerHTML = '<span class="spotlight-file-art" aria-hidden="true"><b>&#9733;</b><small>Featured Work</small></span>';
}, true);

app.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (homeNavigationMobileOpen) setHomeNavigationMobileOpen(false);
  document.querySelectorAll(".google-apps-menu[open]").forEach(menu => menu.removeAttribute("open"));
  document.querySelectorAll(".header-account-menu[open]").forEach(menu => menu.removeAttribute("open"));
});

document.addEventListener("click", event => {
  const googleMenu = event.target.closest(".google-apps-menu");
  const accountMenu = event.target.closest(".header-account-menu");
  if (!googleMenu) document.querySelectorAll(".google-apps-menu[open]").forEach(menu => menu.removeAttribute("open"));
  if (!accountMenu) document.querySelectorAll(".header-account-menu[open]").forEach(menu => menu.removeAttribute("open"));
});

window.addEventListener("resize", () => {
  if (screen.name === "home") syncHomeNavigationAccessibility();
}, { passive: true });

app.addEventListener("click", async event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "homeNavigate") {
    const destination = document.getElementById(target.dataset.target || "");
    if (destination) {
      updateHomeNavigationActive(destination.id);
      setHomeNavigationMobileOpen(false);
      destination.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  if (action === "toggleHomeNavigation") setHomeNavigationMobileOpen(!homeNavigationMobileOpen);
  if (action === "closeHomeNavigation") setHomeNavigationMobileOpen(false);
  if (action === "toggleHomeNavigationCollapse") {
    homeNavigationCollapsed = !homeNavigationCollapsed;
    try {
      localStorage.setItem(HOME_NAVIGATION_COLLAPSED_KEY, String(homeNavigationCollapsed));
    } catch {}
    applyHomeNavigationCollapsedState();
  }

  if (action === "back") {
    if (screen.name === "thread") setScreen({ name: "coltCorner" });
    else if (screen.name === "coltRun") leaveColtRun();
    else if (screen.name === "studentSpotlights" && spotlightCollectionFilter) {
      spotlightCollectionFilter = "";
      spotlightGradeFilter = "all";
      spotlightFolderSearchQuery = "";
      render();
    }
    else if (["dashboard", "category", "pin", "login", "account", "messages", "assignments", "classroomPass", "coltCorner", "studentSpotlights"].includes(screen.name)) setScreen({ name: "home" });
    else setScreen({ name: "dashboard" });
  }
  if (action === "teacher") {
    if (isTeacher()) {
      await loadApprovedStudents();
      await openTeacherDashboard();
    } else setScreen({ name: "pin" });
  }
  if (action === "showStudentPasswordReset") {
    const registerForm = document.getElementById("studentRegisterForm");
    const loginEmail = document.getElementById("studentLoginEmail");
    const registerEmail = document.getElementById("studentRegisterEmail");
    if (registerForm) {
      registerForm.dataset.mode = "password-reset";
      document.getElementById("studentRegisterHeading").textContent = "Create a New Password";
      document.getElementById("studentPasswordResetHint").hidden = false;
      document.getElementById("studentActivationCodeLabel").textContent = "One-time password reset code";
      document.getElementById("studentRegisterNameField").hidden = true;
      document.getElementById("studentRegisterGradeField").hidden = true;
      document.getElementById("studentRegisterSubmit").textContent = "Save New Password";
      if (registerEmail && loginEmail && loginEmail.value.trim()) registerEmail.value = loginEmail.value.trim();
      registerForm.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => document.getElementById("studentActivationCode")?.focus(), 320);
    }
  }
  if (action === "showStudentFirstLogin") {
    const registerForm = document.getElementById("studentRegisterForm");
    if (registerForm) {
      registerForm.dataset.mode = "first-login";
      document.getElementById("studentRegisterHeading").textContent = "First Login";
      document.getElementById("studentPasswordResetHint").hidden = true;
      document.getElementById("studentActivationCodeLabel").textContent = "One-time activation code";
      document.getElementById("studentRegisterNameField").hidden = false;
      document.getElementById("studentRegisterGradeField").hidden = false;
      document.getElementById("studentRegisterSubmit").textContent = "Create Account";
      registerForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  if (action === "openMessages") {
    directMessageStatus = "";
    if (isTeacher()) {
      await loadApprovedStudents();
      dashboardSection = "messages";
      const newest = newestUnreadDirectMessage();
      if (newest) {
        selectedMessageStudentEmail = newest.studentEmail;
        teacherMessageSearch = "";
        teacherMessageGrade = "all";
        teacherMessageHistoryFilter = "messaged";
        teacherMessagePage = 0;
      }
      sessionStorage.setItem("teacherDashboardSection", dashboardSection);
      setScreen({ name: "dashboard" });
      if (selectedMessageStudentEmail) {
        await markCurrentDirectMessagesRead(selectedMessageStudentEmail);
        render();
      }
      revealDirectMessage(newest?.id);
    } else if (isApprovedStudent()) {
      const newest = newestUnreadDirectMessage();
      setScreen({ name: "messages" });
      await markCurrentDirectMessagesRead(authSession.email);
      render();
      revealDirectMessage(newest?.id);
    } else {
      setScreen({ name: "login" });
    }
  }
  if (action === "messageFeedbackStudent" && isTeacher()) {
    await loadApprovedStudents();
    const feedback = websiteRequests.find(request => request.id === target.dataset.id);
    const student = feedback && feedbackMessageStudent(feedback);
    if (!student) {
      window.alert("This feedback cannot be linked to one approved student. Please verify the student in Private Messages before starting a conversation.");
      return;
    }
    selectedMessageStudentEmail = student.email;
    teacherMessageSearch = "";
    teacherMessageGrade = "all";
    teacherMessageHistoryFilter = "all";
    teacherMessagePage = 0;
    directMessageStatus = "";
    dashboardSection = "messages";
    sessionStorage.setItem("teacherDashboardSection", dashboardSection);
    setScreen({ name: "dashboard" });
    await markCurrentDirectMessagesRead(selectedMessageStudentEmail);
    render();
    requestAnimationFrame(() => {
      document.getElementById("directMessageText")?.focus();
    });
  }
  if (action === "messageGrade") {
    teacherMessageGrade = ["all", "4", "5", "6", "7"].includes(target.dataset.grade) ? target.dataset.grade : "all";
    directMessageStatus = "";
    render();
  }
  if (action === "messageHistoryFilter") {
    teacherMessageHistoryFilter = ["messaged", "unread", "needs-reply", "all"].includes(target.dataset.filter) ? target.dataset.filter : "messaged";
    teacherMessagePage = 0;
    directMessageStatus = "";
    render();
  }
  if (action === "messagePage") {
    teacherMessagePage += Number(target.dataset.page) === 1 ? 1 : -1;
    render();
  }
  if (action === "messageReplyStatus" && isTeacher()) {
    target.disabled = true;
    try {
      const result = await sharedBackend.request("/api/direct-messages/reply-status", {
        method: "PATCH",
        body: JSON.stringify({ studentEmail: target.dataset.email, messageId: target.dataset.messageId, noReplyNeeded: target.dataset.resolved === "true" })
      });
      directMessages = normalizeDirectMessages(result.directMessages);
      directMessageStatus = target.dataset.resolved === "true" ? "Marked as no reply needed." : "Marked as needs reply.";
    } catch (error) {
      directMessageStatus = error.message;
    }
    render();
  }
  if (action === "messageLatest") {
    const history = document.querySelector(".teacher-message-conversation .direct-message-history");
    if (history) history.scrollTop = history.scrollHeight;
  }
  if (action === "clearMessageStudent") {
    selectedMessageStudentEmail = "";
    directMessageStatus = "";
    render();
  }
  if (action === "selectMessageStudent") {
    const nextStudentEmail = String(target.dataset.email || "").toLowerCase();
    if (selectedMessageStudentEmail === nextStudentEmail) {
      selectedMessageStudentEmail = "";
      directMessageStatus = "";
      render();
    } else {
      selectedMessageStudentEmail = nextStudentEmail;
      directMessageStatus = "";
      await markCurrentDirectMessagesRead(selectedMessageStudentEmail);
      render();
      requestAnimationFrame(() => {
        const history = document.querySelector(".teacher-message-conversation .direct-message-history");
        if (history) history.scrollTop = history.scrollHeight;
      });
    }
  }
  if (action === "teacherDashboard") {
    await loadApprovedStudents();
    await openTeacherDashboard();
  }
  if (action === "teacherSettings") {
    await loadApprovedStudents();
    dashboardSection = "settings";
    sessionStorage.setItem("teacherDashboardSection", dashboardSection);
    setScreen({ name: "dashboard" });
  }
  if (action === "dashboardSection") {
    const nextSection = dashboardSections.some(section => section.id === target.dataset.section) ? target.dataset.section : "overview";
    if (nextSection === "passes") await loadClassroomPassData(false);
    dashboardSection = nextSection;
    sessionStorage.setItem("teacherDashboardSection", dashboardSection);
    render();
    if (nextSection === "messages" && selectedMessageStudentEmail) {
      await markCurrentDirectMessagesRead(selectedMessageStudentEmail);
      render();
    }
    document.getElementById("dashboardWorkspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (action === "coltCornerGrade") {
    cornerGradeReadStatus = "";
    coltCornerTopicPage = 1;
    teacherColtCornerGrade = ["4", "5", "6", "7"].includes(target.dataset.grade) ? target.dataset.grade : "4";
    if (screen.name === "thread") setScreen({ name: "coltCorner" });
    else render();
  }
  if (action === "markCornerGradeRead" && isTeacher()) {
    const grade = target.dataset.grade;
    cornerGradeReadStatus = markColtCornerGradeRead(grade)
      ? `Grade ${grade} marked as read. New activity will notify you again.`
      : "Could not save read status. Check that browser storage is available.";
    render();
  }
  if (action === "cornerAdminSection") {
    if (!isTeacher()) return;
    cornerAdminSection = ['review', 'topics', 'history', 'muted'].includes(target.dataset.section) ? target.dataset.section : 'review';
    render();
    document.getElementById('cornerAdminHeading')?.focus({preventScroll:true});
  }
  if (action === "cornerAdminPage") {
    if (!isTeacher()) return;
    const threadId = target.dataset.thread;
    const state = threadId ? cornerReplyPages : cornerAdminPages;
    state[target.dataset.key] = Math.max(0, Number(target.dataset.page) || 0);
    render();
    const details = threadId && [...document.querySelectorAll('[data-admin-thread]')].find(el => el.dataset.adminThread === threadId);
    if (details) { details.open = true; details.querySelector('summary')?.focus(); }
    else document.getElementById('cornerAdminHeading')?.focus();
  }
  if (action === "dashboardLinkPage") {
    dashboardLinkPage = Math.max(1, Number(target.dataset.page) || 1);
    render();

    document.getElementById("dashboardWorkspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (action === "coltCornerTopicPage") {
    coltCornerTopicPage = Number(target.dataset.page) || 1;
    const list = document.querySelector(".thread-list");
    if (list) {
      list.outerHTML = renderThreadTable(visibleColtCornerThreads());
      const heading = document.querySelector(".thread-list-heading");
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: "start" });
    }
  }
  if (action === "gradebookGrade") {
    dashboardGradebookGrade = ["4", "5", "6", "7"].includes(target.dataset.grade) ? target.dataset.grade : "4";
    dashboardGradebookAssignment = "all";
    dashboardGradebookSearch = "";
    render();
  }
  if (action === "viewGradebookStudent") {
    dashboardSubmissionSearch = target.dataset.student || "";
    dashboardAssignmentFilter = dashboardGradebookAssignment;
    dashboardGradeFilter = dashboardGradebookGrade;
    dashboardSubmissionStatus = "all";
    dashboardSection = "assignments";
    selectedSubmissionId = "";
    sessionStorage.setItem("teacherDashboardSection", dashboardSection);
    render();

    document.getElementById("dashboardWorkspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (action === "login") {
    authMessage = "";
    setScreen({ name: "login" });
  }
  if (action === "hideCollectibleShelf" || action === "showCollectibleShelf") {
    if (!isSignedIn()) return;
    const owner = { role: authSession.role, email: authSession.email };
    const showing = action === 'showCollectibleShelf';
    const side = target.dataset.shelfSide === 'right' ? 'right' : 'left';
    const selectedShelf = side === 'right' ? authSession.homeShelfRight : authSession.homeShelf;
    const menu = target.closest('.shelf-visibility-controls') || (showing ? target.closest('.shelf-restore') : document.getElementById(side === 'right' ? 'shelfSettingsMenuRight' : 'shelfSettingsMenu'));
    menu?.querySelectorAll('button').forEach(button => { button.disabled = true; });
    try {
      const result = await sharedBackend.request('/api/home-shelf', { method:'POST', body:JSON.stringify({ ...window.CollectibleShelf.clean(selectedShelf), enabled:showing, side }) });
      if (!isSignedIn() || authSession.role !== owner.role || authSession.email !== owner.email) return;
      authSession = result.session; render();
      document.querySelector('.header-account-summary')?.focus();
    } catch (error) {
      if (menu?.isConnected) menu.querySelector('[role="status"]').textContent = error.message || 'Could not update shelf. Please try again.';
    } finally { menu?.querySelectorAll('button').forEach(button => { button.disabled = false; }); }
    return;
  }
  if (action === "collectibleShelf") {
    if (!isSignedIn()) return;
    const owner = { role: authSession.role, email: authSession.email };
    const side = target.dataset.shelfSide === 'right' ? 'right' : 'left';
    window.CollectibleShelf.open({
      side,
      selected: side === 'right' ? authSession.homeShelfRight : authSession.homeShelf,
      save: value => sharedBackend.request("/api/home-shelf", { method: "POST", body: JSON.stringify({...value, side}) }),
      onSave: result => {
        if (!isSignedIn() || authSession.role !== owner.role || authSession.email !== owner.email) return;
        authSession = result.session;
        render();
        document.querySelector('.header-account-summary')?.focus();
      }
    });
    return;
  }
  if (action === "homeBackground") {
    target.closest("details").open = false;
    const session = authSession;
    window.HomeBackground.edit(document.querySelector("#home-top"), session.homeBackground, background => {
      if (session.role === authSession.role && session.email === authSession.email) {
        authSession.homeBackground = background;
        render();
      }
    });
    return;
  }
  if (action === "openMyProfile") { openMyProfile(); return; }
  if (action === "account") {
    accountPasswordMessage = "";
    setScreen({ name: "account" });
  }
  if (action === "logout") {
    try {
      await sharedBackend.logout();
    } catch {}
    changeAuthSession({ authenticated: false, role: "guest", name: "", email: "", grade: "", avatarUrl: "" });
    accountPasswordMessage = "";
    classThreads = [];
    directMessages = [];
    teacherMessageDrafts.clear();
    teacherMessagePage = 0;
    selectedMessageStudentEmail = "";
    teacherMessageSearch = "";
    teacherMessageGrade = "all";
    teacherMessageHistoryFilter = "messaged";
    directMessageStatus = "";
    mutedStudents = [];
    websiteRequests = [];
    approvedStudents = [];
    assignments = [];
    submissions = [];
    studentSpotlights = [];
    classroomPassData = normalizeClassroomPassPayload(null);
    classroomPassDestination = "";
    classroomPassMessage = "";
    activationCodeResults = [];
    setScreen({ name: "home" });
  }
  if (action === "toggleTheme") toggleTheme();
  if (action === "category") {
    categorySearchQuery = "";
    setScreen({ name: "category", category: target.dataset.category });
  }

  if (action === "openClassroomPass") {
    if (!isSignedIn()) setScreen({ name: "login" });
    else if (isTeacher()) {
      await loadClassroomPassData(false);
      dashboardSection = "passes";
      sessionStorage.setItem("teacherDashboardSection", dashboardSection);
      setScreen({ name: "dashboard" });
    } else {
      classroomPassMessage = "";
      await loadClassroomPassData(false);
      setScreen({ name: "classroomPass" });
    }
  }
  if (action === "selectClassroomPassDestination") {
    classroomPassDestination = classroomPassData.destinations.includes(target.dataset.destination) ? target.dataset.destination : "";
    classroomPassMessage = "";
    render();
  }
  if (action === "startClassroomPass") {
    if (!classroomPassDestination) return;
    try {
      classroomPassData = normalizeClassroomPassPayload(await sharedBackend.startClassroomPass(classroomPassDestination));
      classroomPassDestination = "";
      classroomPassMessage = "Your departure time was recorded automatically.";
      render();
    } catch (error) {
      classroomPassMessage = error.message;
      await loadClassroomPassData(false);
      render();
    }
  }
  if (action === "returnClassroomPass") {
    try {
      classroomPassData = normalizeClassroomPassPayload(await sharedBackend.returnClassroomPass());
      classroomPassMessage = "Welcome back. Your return time was recorded automatically.";
      render();
    } catch (error) {
      classroomPassMessage = error.message;
      render();
    }
  }
  if (action === "teacherReturnClassroomPass") {
    try {
      classroomPassData = normalizeClassroomPassPayload(await sharedBackend.closeClassroomPass(target.dataset.id));
      classroomPassMessage = "The student was marked as returned.";
      render();
    } catch (error) {
      classroomPassMessage = error.message;
      render();
    }
  }
  if (action === "deleteClassroomPass") {
    const pass = classroomPassData.passes.find(item => item.id === target.dataset.id);
    modal = {
      title: "Delete Classroom Pass record?",
      message: `This permanently removes ${pass ? `${pass.studentName}'s ${pass.destination} pass` : "this pass record"}.`,
      confirmText: "Delete Record",
      onConfirm: async () => {
        classroomPassData = normalizeClassroomPassPayload(await sharedBackend.deleteClassroomPass(target.dataset.id));
        classroomPassMessage = "The pass record was deleted.";
        render();
      }
    };
    render();
  }
  if (action === "assignmentView") {
    assignmentView = target.dataset.view || "todo";
    selectedAssignmentId = "";
    render();
  }
  if (action === "submissionMethod") {
    submissionMethod = target.dataset.method === "link" ? "link" : "file";
    render();
  }
  if (action === "selectAssignment") {
    selectedAssignmentId = target.dataset.id;
    render();
  }
  if (action === "replaceSubmission") {
    replacingAssignmentId = selectedAssignmentId;
    assignmentView = "todo";
    render();
  }
  if (action === "cancelReplacement") {
    replacingAssignmentId = "";
    assignmentView = "submitted";
    render();
  }
  if (action === "newAssignment") {
    assignmentEditorId = "new";
    render();
  }
  if (action === "editAssignment") {
    assignmentEditorId = target.dataset.id;
    render();
  }
  if (action === "closeAssignmentEditor") {
    assignmentEditorId = "";
    render();
  }
  if (action === "selectSubmission") {
    selectedSubmissionId = target.dataset.id;
    render();
  }
  if (action === "deleteAssignment") {
    const assignment = assignments.find(item => item.id === target.dataset.id);
    modal = {
      title: "Delete assignment?",
      message: `This permanently removes ${assignment ? assignment.title : "this assignment"} and every submitted file attached to it.`,
      confirmText: "Delete Assignment",
      onConfirm: async () => {
        const result = await sharedBackend.deleteAssignment(target.dataset.id);
        assignments = normalizeAssignments(result.assignments);
        submissions = normalizeSubmissions(result.submissions);
        selectedSubmissionId = "";
        render();
      }
    };
    render();
  }
  if (action === "deleteSubmission") {
    const submission = submissions.find(item => item.id === target.dataset.id);
    modal = {
      title: "Delete submission?",
      message: `This permanently removes ${submission ? submission.studentName + "'s file" : "this submitted file"}.`,
      confirmText: "Delete Submission",
      onConfirm: async () => {
        const result = await sharedBackend.deleteSubmission(target.dataset.id);
        assignments = normalizeAssignments(result.assignments);
        submissions = normalizeSubmissions(result.submissions);
        selectedSubmissionId = "";
        render();
      }
    };
    render();
  }
  if (action === "randomActivity") {
    if (randomActivitySettings.locked) return;
    randomActivity = pickRandomActivity();
    const card = document.getElementById("randomActivityCard");
    if (card) card.outerHTML = renderRandomActivityCard();
    observeDeferredVideos(app);
  }
  if (action === "openColtCorner") setScreen({ name: isSignedIn() ? "coltCorner" : "login" });
  if (action === "openNewColtCornerTopic") openNewColtCornerTopic();
  if (action === "openStudentSpotlights") {
    spotlightCollectionFilter = "";
    spotlightGradeFilter = "all";
    spotlightSearchQuery = "";
    spotlightFolderSearchQuery = "";
    setScreen({ name: isSignedIn() ? "studentSpotlights" : "login" });
  }
  if (action === "spotlightCollection") {
    spotlightCollectionFilter = spotlightCollectionKey(target.dataset.collection);
    spotlightGradeFilter = "all";
    spotlightSearchQuery = "";
    render();
  }
  if (action === "spotlightCollections") {
    spotlightCollectionFilter = "";
    spotlightGradeFilter = "all";
    spotlightSearchQuery = "";
    spotlightFolderSearchQuery = "";
    render();
  }
  if (action === "toggleSpotlightPrivacy" && authSession?.role === "teacher") {
    hideTeacherSpotlightLikes = !hideTeacherSpotlightLikes;
    render();
    app.querySelector('[data-action="toggleSpotlightPrivacy"]')?.focus({ preventScroll: true });
    return;
  }
  if (action === "spotlightLike") {
    const id = target.dataset.id;
    const session = authSession;
    target.disabled = true;
    try {
      const result = await sharedBackend.request(`/api/student-spotlights/${encodeURIComponent(id)}/like`, {
        method: target.getAttribute("aria-pressed") === "true" ? "DELETE" : "PUT"
      });
      if (authSession?.role !== session.role || authSession.email !== session.email) return;
      const item = studentSpotlights.find(entry => entry.id === id);
      if (item) {
        Object.assign(item, result);
        if (session.role === "teacher" && hideTeacherSpotlightLikes && screen.name === "studentSpotlights") {
          render();
          return;
        }
        const button = app.querySelector(`[data-action="spotlightLike"][data-id="${CSS.escape(id)}"]`);
        if (button) {
          button.querySelector("span").textContent = item.likeCount;
          button.setAttribute("aria-pressed", String(item.likedByMe));
          button.setAttribute("aria-label", `Like ${item.title}, ${item.likeCount} ${item.likeCount === 1 ? "like" : "likes"}`);
        }
      }
    } catch (error) {
      window.alert(error.message || "Could not save your like. Please try again.");
    } finally {
      target.disabled = false;
    }
    return;
  }
  if (action === "spotlightGrade") {
    spotlightGradeFilter = ["all", "2", "3", "4", "5", "6", "7"].includes(target.dataset.grade) ? target.dataset.grade : "all";
    render();
  }
  if (action === "newStudentSpotlight") {
    spotlightEditorId = "new";
    spotlightStatusMessage = "";
    render();
    revealStudentSpotlightEditor();
  }
  if (action === "editStudentSpotlight") {
    const spotlightId = target.dataset.id || "";
    if (!studentSpotlights.some(item => item.id === spotlightId)) {
      spotlightStatusMessage = "Error: That featured project could not be found. Refresh the page and try again.";
      render();
      return;
    }
    spotlightEditorId = spotlightId;
    spotlightStatusMessage = "";
    render();
    revealStudentSpotlightEditor();
  }
  if (action === "closeStudentSpotlightEditor") {
    spotlightEditorId = "";
    spotlightStatusMessage = "";
    render();
  }
  if (action === "removeStudentSpotlightFile") {
    try {
      const result = await sharedBackend.removeStudentSpotlightFile(target.dataset.id);
      studentSpotlights = normalizeStudentSpotlights(result.studentSpotlights);
      spotlightStatusMessage = "The uploaded file was removed.";
      render();
    } catch (error) {
      spotlightStatusMessage = `Error: ${error.message}`;
      render();
    }
  }
  if (action === "deleteStudentSpotlight") {
    const item = studentSpotlights.find(entry => entry.id === target.dataset.id);
    modal = {
      title: "Delete featured work?",
      message: `This permanently removes ${item ? item.title : "this spotlight"} from the gallery.`,
      confirmText: "Delete Spotlight",
      onConfirm: async () => {
        const result = await sharedBackend.deleteStudentSpotlight(target.dataset.id);
        studentSpotlights = normalizeStudentSpotlights(result.studentSpotlights);
        spotlightEditorId = "";
        spotlightStatusMessage = "The spotlight was deleted.";
        render();
      }
    };
    render();
  }
  if (action === "openColtRun") {
    window.dispatchEvent(new CustomEvent("colt-run-opening"));
    setScreen({ name: "coltRun" });
  }
  if (action === "threadBackToTop" && screen.name === "thread") {
    const heading = app.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  if (action === "threadJumpBottom" && screen.name === "thread") {
    const composer = document.getElementById("replyForm");
    composer?.scrollIntoView({ block: "end", behavior: "instant" });
    document.getElementById("replyMessage")?.focus({ preventScroll: true });
  }
  if (action === "threadReplyPage") {
    const thread = classThreads.find(item => item.id === target.dataset.threadId);
    if (thread && screen.name === "thread" && screen.id === thread.id) {
      threadReplyPages.set(thread.id, Number(target.dataset.page) || 1);
      const list = document.querySelector(".thread-reply-list");
      if (list) {
        list.innerHTML = renderThreadReplyList(thread);
        refreshThreadReplyTopPager(thread);
        markVisibleColtCornerTopicsSeen();
        const heading = list.querySelector(".forum-reply-heading");
        heading?.focus({ preventScroll:true });
        heading?.scrollIntoView({ block:"start", behavior:"instant" });
      }
    }
  }
  if (action === "openThread") setScreen({ name: "thread", id: target.dataset.id });
  if (action === "openGoogleApp") {
    target.closest(".google-apps-menu")?.removeAttribute("open");
    window.open(target.dataset.url, "_blank", "noopener,noreferrer");
  }
  if (action === "open") window.open(target.dataset.url, "_blank", "noopener,noreferrer");
  if (action === "add") setScreen({ name: "edit", id: null });
  if (action === "edit") setScreen({ name: "edit", id: target.dataset.id });
  if (action === "changePin") setScreen({ name: "changePin" });
  if (action === "manageStudentPassword") {
    teacherPasswordStudentEmail = target.dataset.email || "";
    teacherPasswordMessage = "";
    render();
    window.setTimeout(() => document.querySelector(".teacher-student-password-form input[name='newPassword']")?.focus(), 0);
  }
  if (action === "cancelTeacherStudentPassword") {
    teacherPasswordStudentEmail = "";
    teacherPasswordMessage = "";
    render();
  }
  if (action === "removeApprovedStudent") {
    try {
      const result = await sharedBackend.removeApprovedStudent(target.dataset.email);
      approvedStudents = result.students || [];
      render();
    } catch (error) {
      authMessage = error.message;
    }
  }
  if (action === "resetStudentBackground") {
    const email = target.dataset.email;
    if (!window.confirm("Restore the school background for " + email + "?")) return;
    try {
      const result = await sharedBackend.request("/api/home-background/student-reset", {method:"POST",body:JSON.stringify({email})});
      approvedStudents = result.students;
    } catch (error) {authMessage = error.message;}
    render();
    return;
  }
  if (action === "resetStudentCode") {
    try {
      const result = await sharedBackend.resetStudentCode(target.dataset.email);
      approvedStudents = result.students || [];
      activationCodeResults = [{ email: result.email, activationCode: result.activationCode }];
      render();
    } catch (error) {
      authMessage = error.message;
    }
  }
  if (action === "regenerateStudentCodes") {
    try {
      const result = await sharedBackend.regenerateStudentCodes();
      approvedStudents = result.students || [];
      activationCodeResults = result.activationCodes || [];
      render();
    } catch (error) {
      authMessage = error.message;
    }
  }
  if (action === "downloadActivationCodes" && activationCodeResults.length) {
    const rows = [
      ["Student Email", "One-Time Activation Code"],
      ...activationCodeResults.map(item => [item.email, item.activationCode])
    ];
    const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `classroom-launchpad-activation-codes-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
  if (action === "delete") {
    const link = links.find(item => item.id === target.dataset.id);
    modal = {
      title: "Delete website?",
      message: `This will remove ${link ? link.title : "this website"} from the student lists.`,
      confirmText: "Delete",
      onConfirm: () => saveLinks(links.filter(item => item.id !== target.dataset.id))
    };
    render();
  }
  if (action === "deleteRequest") {
    saveWebsiteRequests(websiteRequests.filter(item => item.id !== target.dataset.id));
  }
  if (action === "deleteThread") {
    try {
      const result = await sharedBackend.deleteThread(target.dataset.id);
      classThreads = normalizeThreads(result && result.threads);
      moderationQueue = normalizeModerationItems(result && result.moderation && result.moderation.pending);
      recentlyModerated = normalizeModerationItems(result && result.moderation && result.moderation.recent);
      render();
    } catch (error) {
      authMessage = error.message;
    }
  }
  if (action === "deleteReply") {
    try {
      const result = await sharedBackend.deleteReply(target.dataset.threadId, target.dataset.replyId);
      classThreads = normalizeThreads(result && result.threads);
      moderationQueue = normalizeModerationItems(result && result.moderation && result.moderation.pending);
      recentlyModerated = normalizeModerationItems(result && result.moderation && result.moderation.recent);
      render();
    } catch (error) {
      authMessage = error.message;
    }
  }
  if (action === "moderatePost") {
    const moderationAction = target.dataset.moderationAction;
    const card = target.closest("[data-moderation-card]");
    const update = { action: moderationAction };
    if (moderationAction === "edit_approve" && card) {
      const titleInput = card.querySelector(".moderation-edit-title");
      const messageInput = card.querySelector(".moderation-edit-message");
      update.title = titleInput ? titleInput.value.trim() : "";
      update.message = messageInput ? messageInput.value.trim() : "";
    }
    target.disabled = true;
    try {
      const result = await sharedBackend.moderatePost(target.dataset.id, update);
      classThreads = normalizeThreads(result && result.threads);
      moderationQueue = normalizeModerationItems(result && result.moderation && result.moderation.pending);
      recentlyModerated = normalizeModerationItems(result && result.moderation && result.moderation.recent);
      render();
    } catch (error) {
      target.disabled = false;
      const status = document.getElementById("moderationDashboardStatus");
      if (status) {
        status.textContent = error.message;
        status.classList.add("error");
      }
    }
  }
  if (action === "muteStudent") {
    const name = target.dataset.student || "";
    const normalized = normalizeStudentName(name);
    if (normalized && !mutedStudents.some(student => student.normalized === normalized)) {
      saveMutedStudents([
        { id: makeId(), name: name.trim().replace(/\s+/g, " "), normalized, createdAt: new Date().toISOString() },
        ...mutedStudents
      ]);
    }
  }
  if (action === "unmuteStudent") {
    saveMutedStudents(mutedStudents.filter(student => student.id !== target.dataset.id));
  }
  if (action === "pauseTimer") {
    const remainingSeconds = getClassTimerRemaining(classTimer);
    saveClassTimer({
      ...classTimer,
      status: remainingSeconds <= 0 ? "ended" : "paused",
      remainingSeconds,
      endAt: "",
      updatedAt: new Date().toISOString()
    });
  }
  if (action === "resumeTimer") {
    const remainingSeconds = Math.max(1, getClassTimerRemaining(classTimer));
    saveClassTimer({
      ...classTimer,
      status: "running",
      remainingSeconds,
      endAt: new Date(Date.now() + remainingSeconds * 1000).toISOString(),
      updatedAt: new Date().toISOString()
    });
  }
  if (action === "resetTimer") {
    saveClassTimer({
      ...classTimer,
      status: "paused",
      remainingSeconds: classTimer.durationSeconds || DEFAULT_CLASS_TIMER.durationSeconds,
      endAt: "",
      updatedAt: new Date().toISOString()
    });
  }
  if (action === "clearTimer") {
    saveClassTimer({ ...DEFAULT_CLASS_TIMER, updatedAt: new Date().toISOString() });
  }
  if (action === "reset") {
    modal = {
      title: "Reset all links?",
      message: "This restores the original sample links and removes teacher edits.",
      confirmText: "Reset",
      onConfirm: () => saveLinks(defaultLinks.map(link => ({ ...link, id: makeId() })))
    };
    render();
  }
  if (action === "closeModal") {
    modal = null;
    render();
  }
  if (action === "confirmModal") {
    const run = modal && modal.onConfirm;
    modal = null;
    if (run) run();
    render();
  }
});

app.addEventListener("change", event => {
  const target = event.target;
  if (!target.matches("[data-action]")) return;
  if (target.dataset.action === "toggleActive") updateLink(target.dataset.id, { active: target.checked });
  if (target.dataset.action === "toggleToday") updateLink(target.dataset.id, { todayChoice: target.checked });
  if (target.dataset.action === "toggleRandomActivityLock") {
    saveRandomActivitySettings({
      locked: target.checked,
      updatedAt: new Date().toISOString()
    });
  }
});

window.addEventListener("popstate", () => setScreen({ name: isDirectColtRunPath() ? "coltRun" : "home" }));

window.ClassroomLaunchpadAssistantData = Object.freeze({
  getApprovedLinks() {
    return links
      .filter(link => link && link.active !== false)
      .map(link => ({
        id: String(link.id || ""),
        title: String(link.title || ""),
        instruction: String(link.instruction || ""),
        category: String(link.category || ""),
        url: String(link.url || ""),
        active: true
      }));
  },
  getCategories() {
    return [...categories];
  },
  getClassroomRules() {
    return [...CLASSROOM_EXPECTATIONS];
  },
  getTodayDirections() {
    return "Check the classroom board or ask your teacher for today's instructions. My Launchpad holds your personal favorites and recently opened activities, not assignments.";
  },
  getCurrentScreen() {
    return screen.name;
  },
  isApprovedLinksReady() {
    return approvedLinksReady;
  },
  openApprovedLink(id) {
    const approved = links.find(link => link && link.active !== false && String(link.id) === String(id));
    if (!approved) return false;
    try {
      const url = new URL(approved.url);
      if (!["http:", "https:"].includes(url.protocol)) return false;
      window.MyLaunchpad.record(`link:${approved.id}`);
      window.open(url.href, "_blank", "noopener,noreferrer");
      return true;
    } catch {
      return false;
    }
  }
});

window.addEventListener('launchpad-scene-styles-ready', () => {
  if (homeSceneSessionReady && screen.name === 'home') render();
});

async function initializeApp() {
  const initialAuthVersion = authChangeVersion;
  render();
  if (sharedBackend.enabled) {
    try {
      const [configResult, sessionResult] = await Promise.all([
        sharedBackend.loadAuthConfig(),
        sharedBackend.loadSession()
      ]);
      authConfig = { ...authConfig, ...(configResult || {}) };
      if (initialAuthVersion === authChangeVersion) {
        authSession = sessionResult?.session || authSession;
        await loadSharedState(false);
      }
      startSharedSync();
      if (isSignedIn()) await loadClassroomPassData(false);
      if (isTeacher()) await loadApprovedStudents();
    } catch {}
  }
  if (!sharedBackend.enabled) resolveInitialSharedState(null);
  homeSceneSessionReady = true;
  render();
  startSharedSync();
}

initializeApp();







