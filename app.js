// Shown in the sidebar and in Settings. Raise it with every update and add a row to VERSIONS.md, together with the ?v= numbers in index.html,
// which make browsers load the new files instead of saved old ones.
const APP_VERSION = "1.39";
const APP_UPDATED = "January 1, 2027";
const courseText = [
  {
    id: "aleph-beis", title: "Aleph-{Beis||Bet|Beth}", subtitle: "Meet your first Hebrew letters", icon: "א", tone: "yellow",
    levels: [...letterText, ...letterChallenges], makeLesson: makeLetterQuestions
  },
  {
    id: "nikud", title: "{Nikud|Nekudos}", subtitle: "Hear the vowel sounds", icon: "◌", tone: "blue",
    makeLesson: makeNikudQuestions
  },
  {
    id: "keriah", title: "Keriah", subtitle: "Read Hebrew with confidence", icon: "א", tone: "green"
  },
  {
    id: "dikduk", title: "Dikduk", subtitle: "Roots, patterns & how words work", icon: "✳", tone: "yellow",
    levels: dikdukLevels, makeLesson: makeDikdukQuestions
  },
  {
    id: "chumash", title: "{Tanach|||Tanakh} & Rashi", subtitle: "Pick from {Chumash||Humash|Humash}, Navi, {Ketuvim|Kesuvim||Kethuvim} or Rashi", icon: "📜", tone: "blue",
    levels: tanachLevels.map(() => ({})), makeLesson: makeTanachQuestions, pick: openTanach, passAt: 3
  },
  {
    id: "gemara", title: "Gemara Aramaic", subtitle: "Learn the words of the sugya", icon: "📖", tone: "purple",
    levels: gemaraLevels, makeLesson: (level) => (isShas(level) ? makeShasLesson(level) : makeGemaraQuestions(level))
  },
  {
    id: "phrases", title: "Rashi & Gemara phrases", subtitle: "Make sense of the flow of a sugya", icon: "💬", tone: "rose",
    levels: [], makeLesson: makeShasLesson, pick: () => openShas("phrases"), passAt: 3
  },
  {
    id: "onkelos", title: "Onkelos", subtitle: "Pick a parasha and learn the Torah in Aramaic", icon: "✡", tone: "teal",
    levels: tanachLevels.map(() => ({})), makeLesson: makeTanachQuestions, pick: () => openTanach("onkelos"), passAt: 3
  }
];

const wordText = [
  { hebrew: "מֶלֶךְ", transliteration: "{melekh|melech||malakh}", meaning: "king · Keriah" },
  { hebrew: "אָב", transliteration: "{av|ov||ov}", meaning: "father · Keriah" },
  { hebrew: "בַּיִת", transliteration: "{bayit|bayis||bayith}", meaning: "house · Keriah" },
  { hebrew: "שָׁמַרְתִּי", transliteration: "{shamarti|shomarti||shomarti}", meaning: "I guarded · Dikduk" },
  { hebrew: "וַיֹּאמֶר", transliteration: "{vayomer|||wayyomar}", meaning: "and he said · {Chumash||Humash|Humash}" },
  { hebrew: "תָּנוּ רַבָּנַן", transliteration: "{tanu rabbanan|tonu rabbonan||tonu rabbonan}", meaning: "the Rabbis taught · Gemara" },
  { hebrew: "מַאי טַעְמָא", transliteration: "mai {ta’ama|ta’amo||ta’mo}", meaning: "what is the reason? · Gemara" },
  { hebrew: "שְׁמַע מִינָּה", transliteration: "shema {minah|minoh||minnoh}", meaning: "infer from this · Gemara" }
];

const defaultState = { parshaSeen: {}, talksDone: [], shasSeen: {}, shasLast: {}, completed: [], xp: 0, streak: 0, todayXp: 0, todayExercises: 0, todayDate: "", lastVisit: "", unlockedThrough: 0, skipBasics: false, levelsDone: {}, ageGroup: "", grade: "", wording: "standard", sound: true, buttonSound: true, laughSound: true, historyPrompt: -1, unlockAll: false, gridsPassed: [], nikudPassed: [], dikdukSeen: {}, gemaraSeen: {}, tanachSeen: {}, onkelosSefer: "", tanachPick: {}, typesOff: [], raceBest: {}, tanachWords: 1, reportButton: true, side: "lashon", modernStart: 0, dictionarySeen: {}, linesSeen: {}, verbSeen: [], typing: {}, typingFrom: 0, typingHints: true, tznius: "", tzniusWords: "", teacherCode: "" };
let state = loadState();
// The order here is the order of the choices inside {a|b|c|d}.
const pronunciations = ["standard", "ashkenaz", "sephardi", "teimani"];
// All lesson content in the wording the learner chose. Refilled whenever the choice changes.
let letterLevels, courses, wordBank, historyUnits;
applyWording();
// Only the spelling of the pronunciation, from {a|b|c|d}.
function inBase(text) {
  return text.replace(/\{([^{}]*\|[^{}]*)\}/g, (_, all) => {
    const choices = all.split("|");
    return choices[pronunciations.indexOf(communityStyle().base)] || choices[0];
  });
}
// The pronunciation, and the names as the community writes them.
function inWording(value) {
  if (typeof value === "string") return styleNames(inBase(value));
  if (Array.isArray(value)) return value.filter((item) => !item.only || item.only.includes(communityStyle().base)).map(inWording);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, inWording(item)]));
  return value;
}
function applyWording() {
  letterLevels = inWording(letterText);
  courses = inWording(courseText);
  keriahCourse().levels = keriahLevels();
  historyUnits = inWording(historyText);
  wordBank = inWording(wordText);
  document.body.dataset.wording = communityStyle().base;
}
let activeView = "home";
let activeCourse = null;
// The questions being played, and which level they belong to (only units split into levels have one).
let lesson = [];
let activeLevel = null;
let openUnit = null;
let questionIndex = 0;
// Questions still to be answered right. A missed one goes to the back and is asked again.
let queue = [];
let missed = [];
let selectedAnswer = null;
let answered = false;
let optionOrder = [];
let correctCount = 0;
let lessonXp = 0;
// XP already saved but still sitting in the coin stack, so the counter at the top waits for it.
let pendingCoins = 0;
// Every coin is 1 XP: one for each right answer, plus a bonus for completing the lesson.
const ANSWER_COINS = 1;
const BONUS_COINS = 5;
// How a missed question is scored, by age. retry: coins for getting it right later. take: coins a wrong answer
// removes from this lesson's stack. takeTotal: XP it also removes from the total earned before. Neither goes below zero.
// Only the range is kept, and only on this device.
const ageGroups = [
  { id: "young", label: "Under 8", retry: 1, take: 0, takeTotal: 0, rule: "Wrong answers cost nothing, and a second try still earns the coin." },
  { id: "middle", label: "8 to 12", retry: 0, take: 0, takeTotal: 0, rule: "Getting it right the first time earns a coin. Second tries are for practice." },
  { id: "older", label: "13 or older", retry: 0, take: 1, takeTotal: 1, rule: "Getting it right the first time earns a coin. A wrong answer takes one off this lesson’s stack and 1 XP off your total." }
];
function ageRule() { return ageGroups.find((group) => group.id === state.ageGroup) || ageGroups[0]; }
function ageButtons() { return `<div class="age-buttons">${ageGroups.map((group) => `<button class="age-button ${group.id === state.ageGroup ? "selected" : ""}" data-age="${group.id}">${group.label}</button>`).join("")}</div>`; }
function ageLabel() { return state.ageGroup ? `Age: ${ageRule().label}` : "Set your age"; }
function ageChip() { return `<button class="age-chip" data-action="change-age"><span class="age-chip-label">${ageLabel()}</span> <b>Change</b></button>`; }
// Opens over the page, so a lesson in progress stays exactly as it was. The new age counts from the next answer.
function openAgeDialog() {
  const dialog = document.getElementById("age-dialog");
  dialog.innerHTML = `<h2>Change your age</h2><p>${inWording("Your age group decides what a wrong answer costs, and how many questions the Aleph-{Beis||Bet|Beth} and {Nikud|Nekudos} lessons have.")} It stays on this device.</p>${ageButtons()}<button class="text-button" data-action="close-age">Cancel</button>`;
  dialog.showModal();
}
function saveAge(id) {
  state.ageGroup = id;
  saveState();
  document.getElementById("age-dialog").close();
  const next = pendingStart;
  pendingStart = null;
  if (activeView === "age" && next) { startLesson(...next); return; }
  if (activeCourse) document.querySelectorAll(".age-chip-label").forEach((label) => { label.textContent = ageLabel(); });
  else render();
  showToast(ageRule().rule);
}
let pendingStart = null;
let coinChange = 0;
let lostCoins = 0;
// XP taken from the total by the last answer, and by the whole lesson.
let totalChange = 0;
let lostTotal = 0;
let celebrated = false;
let celebrateNow = false;
let toastTimer;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("leshoni-progress"));
    if (saved) delete saved.age; // An exact age was saved for a short time; only the range is needed.
    // The Tanach words changed in version 1.30, so which ones have come up starts over. Finished lessons stay finished.
    if (saved && saved.tanachWords !== 1) { saved.tanachSeen = {}; saved.tanachWords = 1; }
    return saved ? { ...defaultState, ...saved } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}
function saveState() { localStorage.setItem("leshoni-progress", JSON.stringify(state)); }
// Dates use the learner's own clock, so a day ends at their midnight.
function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function daysBetween(from, to) {
  return Math.round((new Date(`${to}T00:00:00Z`) - new Date(`${from}T00:00:00Z`)) / 86400000);
}
// Clears today's XP on a new day and ends the streak after a missed day.
function refreshDay() {
  const today = localDate();
  if (state.todayDate !== today) {
    state.todayXp = 0;
    state.todayExercises = 0;
    state.todayDate = today;
  }
  if (!state.lastVisit || daysBetween(state.lastVisit, today) > 1) state.streak = 0;
}
function earnXp(amount) {
  refreshDay();
  state.xp += amount;
  state.todayXp += amount;
  lessonXp += amount;
  pendingCoins += amount;
}
function costNote() {
  if (coinChange < 0 && totalChange) return ` That one cost a coin, and ${totalChange} XP from your total.`;
  if (coinChange < 0) return " That one cost a coin.";
  return totalChange ? ` That one cost ${totalChange} XP from your total.` : "";
}
function flashXpLoss() {
  const stat = document.querySelector(".xp-stat");
  if (!totalChange || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stat.animate([{ color: "#d0453a", transform: "scale(1.35)" }, { color: "#d0453a", transform: "scale(1)", offset: .6 }, { transform: "none" }], { duration: 1100, easing: "ease-out" });
}
function loseCoins(amount) {
  refreshDay();
  state.xp = Math.max(0, state.xp - amount);
  state.todayXp = Math.max(0, state.todayXp - amount);
  lessonXp -= amount;
  lostCoins += amount;
  pendingCoins = Math.max(0, pendingCoins - amount);
}
function recordLessonDay() {
  refreshDay();
  const today = localDate();
  if (!state.lastVisit || daysBetween(state.lastVisit, today) !== 0) state.streak += 1;
  state.lastVisit = today;
}
function shuffleOptions() {
  const question = lesson[questionIndex];
  optionOrder = shuffled(question.options.map((_, i) => i));
  if (question.fixed) optionOrder.sort((a, b) => (question.options[a] < question.options[b] ? 1 : -1)); // “True” always comes first.
  startGame();
}
// Keriah has different words for different grades, so each set of words keeps its own progress.
function progressKey(course) { return course.id === "keriah" ? `keriah-${keriahSet()}` : course.id; }
function levelsDone(course) { return state.levelsDone[progressKey(course)] || []; }
// TEMPORARY, for testing: "Unlock everything" in Settings opens every unit and level without changing saved progress.
function unitOpen(index) { return state.unlockAll || index <= state.unlockedThrough || state.completed.includes(courses[index].id); }
function levelOpen(course, level) { return isModern(course) ? modernLevelOpen(course, level) : state.unlockAll || isShas(level) || Boolean(course.pick) || level === 0 || (course.levels[level].challenge && unitPassed(course)) || state.completed.includes(course.id) || (!course.levels[level].challenge && levelsDone(course).includes(level - 1)); }
// A unit to pick from (course.pick) counts as finished after course.passAt lessons, in any order.
function unitPassed(course) { return isModern(course) ? modernPassed(course) : course.passAt ? levelsDone(course).length >= course.passAt : levelsDone(course).filter(isShas).length >= 3 || course.levels.every((level, i) => level.challenge || levelsDone(course).includes(i)); }
// The challenges after the levels of a unit are extra. They open together when the levels are done, or when the unit already was.
function lessonCount(course) { return course.levels.filter((level) => !level.challenge).length; }
function nextLevel(course) { return course.levels.findIndex((_, i) => !levelsDone(course).includes(i)); }
function completedCount(id) { return state.completed.includes(id) ? 1 : 0; }
function setActiveView(view) {
  leaveQuestion();
  if (view !== "typing" && typing) { clearInterval(typing.clock); typing = null; }
  activeView = view;
  activeCourse = null;
  document.querySelectorAll(".nav-item[data-view]").forEach((el) => el.classList.toggle("active", el.dataset.view === view));
  render();
}
function iconFor(id) { return courses.find((course) => course.id === id)?.icon || "✦"; }
function leagueStandings() {
  return [
    { name: "You · Ayil’s study group", xp: state.xp, you: true },
    { name: "Shira L.", xp: 70 },
    { name: "Ari M.", xp: 45 },
    { name: "Noam R.", xp: 20 }
  ].sort((a, b) => b.xp - a.xp);
}
// Ayil standing. Hovering or tapping plays his laugh once, all the way through (drawings in ayil-laugh30.webp).
function ayilFigure() {
  if (!filmWorks) return `<div class="ayil-figure"></div>`;
  return `<div class="ayil-figure film"><img src="ayil-still.webp" alt="" draggable="false" /><video src="ayil-laugh.webm?v=${APP_VERSION}" preload="auto" playsinline disablepictureinpicture></video></div>`;
}
// Ayil's head: the GIF ayil-head.gif, the GIF ayil-excited.gif when "cheering," or the "worried" drawing after a missed answer.
function ayilHead(mood) { return `<div class="ayil-head ${mood}"></div>`; }
document.addEventListener("pointerover", (event) => {
  const area = event.target.closest(".ayil-path-buddy, .ayil-figure");
  if (!area || area.contains(event.relatedTarget)) return;
  const ayil = area.matches(".ayil-figure") ? area : area.querySelector(".ayil-figure");
  if (ayil && !ayil.dataset.poses) laugh(ayil);
});
function renderHome() {
  if (isModernSide()) return renderModernHome();
  const completedLessons = courses.filter((course) => state.completed.includes(course.id)).length;
  const currentCourse = courses.find((course, index) => !state.completed.includes(course.id) && index <= state.unlockedThrough && (!state.skipBasics || index >= 2)) || courses[0];
  const progressPercent = Math.min(100, Math.round((state.todayXp / 20) * 100));
  const reviewCount = Math.min(8, 4 + completedLessons);
  const completedExercises = Math.min(7, state.todayExercises);
  document.getElementById("app-view").className = "view-wrap home-view";
  return `
    <div class="landing-layout">
      <section class="landing-main">
        <div class="opening-banner">Double limud <span>·</span> Opening week</div>
        <button class="review-banner" data-view="words"><strong>${reviewCount} words ready for chazara</strong><span>Review words →</span></button>
        <button class="skip-banner" data-action="skip-basics">I already read Hebrew — skip ${inWording("aleph-{beis||bet|beth} and {nikud|nekudos}")}</button>
        <div class="unit-heading"><div><span class="unit-kicker">UNIT ${courses.indexOf(currentCourse) + 1}</span><h2>${currentCourse.title}</h2><p>${currentCourse.subtitle}</p></div><button class="guide-button" data-action="guide">Guide</button></div>
        <div class="path-map" aria-label="Course learning path">
          ${courses.map((course, index) => {
            const done = state.completed.includes(course.id);
            const unlocked = unitOpen(index);
            const isCurrent = currentCourse.id === course.id;
            const label = done ? "Complete" : isCurrent ? (course.pick ? "Pick what to learn" : course.levels ? `Level ${nextLevel(course) + 1} of ${lessonCount(course)}` : "Ready to learn") : unlocked ? course.subtitle : "Complete the lesson before this one to unlock";
            return `<div class="path-stop ${unlocked ? "unlocked" : "locked"} ${done ? "done" : ""} ${isCurrent ? "current" : ""}">
              <button class="path-node" ${unlocked ? `data-start="${course.id}"` : "disabled"} aria-label="${unlocked ? `Start ${course.title}` : `${course.title} locked`}">${done ? "Go" : unlocked ? (isCurrent ? "Go" : "→") : "<span>Almost<br />there</span>"}</button>
              <div class="path-stop-label"><span>UNIT ${index + 1}</span><strong>${course.title}</strong><small>${label}</small></div>
              ${sillyAt(index + (index > 0) + (index > 1), courses.length + 2)}
            </div>${course.id === "aleph-beis" ? gridSubLevel("letters") : course.id === "nikud" ? gridSubLevel("vowels") : ""}`;
          }).join("")}
          <div class="ayil-path-buddy">${ayilFigure()}<span>I'm with you!<br /><strong>— Ayil</strong></span></div>
        </div>
      </section>
      <aside class="dashboard-rail">
        <div class="stats-pills"><div><span>🔥</span><strong>${state.streak}</strong></div><div><span>🪔</span><strong>${Math.max(1, Math.floor(state.xp / 10))}</strong></div><div><span>💎</span><strong>${state.xp}</strong></div><div><span>❤️</span><strong>5/5</strong></div></div>
        <section class="dashboard-card quests-card">
          <div class="rail-heading"><h2>Daily Quests</h2><button class="text-button" data-view="progress">VIEW ALL</button></div>
          <div class="quest-row"><span class="quest-icon amber">ϟ</span><div class="quest-detail"><strong>Earn 20 XP</strong><div class="quest-progress"><span style="width:${progressPercent}%"></span></div></div><b>${state.todayXp} / 20</b><span class="quest-reward">▣</span></div>
          <div class="quest-row"><span class="quest-icon cyan">◷</span><div class="quest-detail"><strong>Complete 7 exercises</strong><div class="quest-progress"><span style="width:${Math.round(completedExercises / 7 * 100)}%"></span></div></div><b>${completedExercises} / 7</b><span class="quest-reward muted">▣</span></div>
          <div class="quest-row"><span class="quest-icon mint">⟳</span><div class="quest-detail"><strong>Review 5 chazara words</strong><div class="quest-progress"><span style="width:${Math.min(100, reviewCount / 5 * 100)}%"></span></div></div><b>${Math.min(5, reviewCount)} / 5</b><span class="quest-reward gold">▣</span></div>
        </section>
        <section class="dashboard-card today-card">
          <h2>Today’s limud</h2><p>${state.todayXp ? "You’re building a beautiful daily habit." : "A lesson or chazara is ready for today."}</p>
          <div class="today-note">${state.todayXp ? `${state.todayXp} XP earned today` : `${reviewCount} words ready for chazara`}</div>
        </section>
        <section class="dashboard-card league-card">
          <div class="rail-heading"><h2>Leagues</h2><button class="text-button" data-view="leagues">VIEW ALL</button></div>
          <p class="league-name">Zera דְּעַת · seat ${leagueStandings().findIndex((row) => row.you) + 1}</p><span class="league-caption">${state.xp} gems this week</span>
          <ol class="leaderboard-preview">${leagueStandings().map((row) => `<li class="${row.you ? "you" : ""}"><span>${row.name}</span><b>${row.xp}</b></li>`).join("")}</ol>
        </section>
      </aside>
    </div>`;
}
// Light swirling round the right answer while a coin pops up. Shown for the first right answer of each lesson.
function celebration(xp) {
  const swirl = (tone, delay, d) => ["wide", "mid", "core"].map((layer) => `<path class="swirl ${tone} ${layer}" style="--d:${delay}s" pathLength="1" d="${d}"/>`).join("");
  const lines = [
    ["green", 0, "M95 118C50 130 4 128 4 108C4 72 70 38 130 31"],
    ["teal", .1, "M120 122C130 145 190 140 240 108C310 62 370 10 440 12C460 13 470 20 475 28"],
    ["green", .18, "M230 125C270 120 270 70 300 40C315 22 335 15 345 20"],
    ["teal", .3, "M600 122C610 145 670 140 720 108C790 62 850 10 920 12C940 13 950 20 955 28"],
    ["green", .38, "M710 125C750 120 750 70 780 40C795 22 815 15 825 20"],
    ["green", .46, "M990 27C1035 15 1081 17 1081 37C1081 73 1015 107 947 117"]
  ];
  const stars = [[12, 21, .3, 34], [26.5, 47, .4, 24], [70.7, 47, .6, 24], [87.3, 81, .75, 34], [17.5, 2, .5, 14], [89.5, -8, .85, 16], [1, 38, .4, 10], [99, 62, .8, 10], [56, 92, .6, 9], [8, 101, .5, 10], [84, 104, .9, 10]];
  const coinArt = `<svg viewBox="0 0 120 124"><defs>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe9a0"/><stop offset=".45" stop-color="#f6bd45"/><stop offset="1" stop-color="#d98a1e"/></linearGradient>
      <radialGradient id="face" cx=".35" cy=".28" r=".85"><stop stop-color="#64cd81"/><stop offset=".5" stop-color="#2c9048"/><stop offset="1" stop-color="#13682a"/></radialGradient></defs>
      <circle cx="60" cy="65" r="57" fill="#a8641a"/><circle cx="60" cy="60" r="57" fill="url(#gold)" stroke="#a8641a" stroke-width="2"/>
      <circle cx="60" cy="60" r="45" fill="url(#face)" stroke="#a8641a" stroke-width="2.5"/><path d="M24 47A39 39 0 0 1 52 22" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>
      <g class="coin-text" text-anchor="middle"><text x="59" y="60" font-size="39">+${xp}</text><text x="60" y="88" font-size="27">XP</text></g></svg>`;
  return `<span class="celebration" aria-hidden="true">
    <svg class="swirls" viewBox="0 0 1085 145" preserveAspectRatio="none">${lines.map((line) => swirl(...line)).join("")}</svg>
    ${stars.map(([x, y, delay, size]) => `<i class="spark" style="left:${x}%;top:${y}%;--d:${delay}s;--s:${size}px"></i>`).join("")}
    <span class="coin-pop"><i class="coin-glow"></i>
      <svg class="coin-lines" viewBox="0 0 200 200"><path d="M40 178Q48 140 72 118M52 160Q62 138 84 124M28 150Q28 130 12 122M150 62Q166 44 186 40M156 122Q172 124 184 136"/></svg>
      <i class="mini-coin one"></i><i class="mini-coin two"></i><i class="spark gold" style="left:-22%;top:30%;--d:.75s;--s:24px"></i><i class="spark gold" style="left:122%;top:28%;--d:.85s;--s:17px"></i><i class="spark gold" style="left:92%;top:104%;--d:.95s;--s:18px"></i>
      <span class="coin">${coinArt}</span><b class="xp-float">+${xp} XP</b></span>
  </span>`;
}
// A stack of coins seen from the side. The top `falling` coins drop in, starting after `delay` seconds.
function coinStack(count, falling, delay, losing = false) {
  const nudge = [0, 2, -1, 1, -2, 1, 0, -1];
  const coins = Array.from({ length: count + (losing ? 1 : 0) }, (_, i) => {
    const order = i - (count - falling);
    return `<svg class="stack-coin ${i >= count ? "leaving" : order >= 0 ? "falling" : ""}" style="--i:${i};--n:${nudge[i % nudge.length]}px;--d:${(delay + Math.max(0, order) * .13).toFixed(2)}s" viewBox="0 0 60 30"><path d="M2 11V19A28 10 0 0 0 58 19V11Z" fill="#c67c1f" stroke="#8f5312" stroke-width="1.5"/><path d="M10 19V25M20 21V28M30 22V29M40 21V28M50 19V25" stroke="#f7c95c" stroke-width="2.2"/><ellipse cx="30" cy="11" rx="28" ry="10" fill="#f9c84f" stroke="#8f5312" stroke-width="1.5"/><ellipse cx="30" cy="11" rx="20" ry="6.6" fill="#2c9048" stroke="#a8641a" stroke-width="1.2"/><path d="M15 9Q20 6 28 5.8" fill="none" stroke="#c9fad7" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  }).join("");
  return `<div class="coin-stack" style="--count:${Math.max(1, count)}" role="img" aria-label="${count} ${count === 1 ? "coin" : "coins"} collected">${coins}</div>`;
}
// One smooth arc: up off the stack, round, and down into the XP counter. Speed eases in and out.
function flightPath(dx, dy, i) {
  const steps = 30;
  const reach = 34 + (i % 3) * 12;
  const lift = -95 - (i % 4) * 14;
  return Array.from({ length: steps + 1 }, (_, step) => {
    const time = step / steps;
    const t = time * time * (3 - 2 * time);
    const u = 1 - t;
    const x = 3 * u * u * t * reach + 3 * u * t * t * (dx * .55 + reach) + t * t * t * dx;
    const y = 3 * u * u * t * lift + 3 * u * t * t * lift + t * t * t * dy;
    const size = 1 - .5 * t * t;
    return { transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(Math.sin(t * Math.PI) * 16).toFixed(1)}deg) scale(${size.toFixed(3)})`, opacity: t > .9 ? Math.max(0, (1 - t) * 10) : 1 };
  });
}
// At the end of a lesson the coins fly off the stack one by one and are counted as XP.
function countCoins() {
  const tally = document.getElementById("coin-tally");
  const coins = [...document.querySelectorAll(".complete-card .stack-coin")].reverse();
  if (!tally || !coins.length || matchMedia("(prefers-reduced-motion: reduce)").matches) { pendingCoins = 0; showXp(); return; }
  const bonus = coins.filter((coin) => coin.classList.contains("falling")).length;
  let counted = 0;
  tally.textContent = "+0 XP";
  setTimeout(() => {
    if (!tally.isConnected) return;
    coins.forEach((coin, i) => {
      if (!coin.isConnected) return;
      const from = coin.getBoundingClientRect();
      const to = tally.getBoundingClientRect();
      const dx = to.left + to.width / 2 - from.left - from.width / 2;
      const dy = to.top + to.height / 2 - from.top - from.height / 2;
      coin.style.animation = "none";
      coin.style.zIndex = 5;
      coin.animate(flightPath(dx, dy, i), { duration: 1000, delay: i * 95, fill: "both" }).onfinish = () => {
        if (!coin.isConnected) return;
        coin.style.visibility = "hidden";
        counted += 1;
        // A rising row of ticks, then the big hit on the last coin.
        if (counted === coins.length) playCoin(0, "hit", 1); else playCoin(0, "tick", 1 + counted * .035, .7);
        pendingCoins = Math.max(0, pendingCoins - 1);
        tally.textContent = `+${counted} XP`;
        tally.parentElement.animate([{ transform: "scale(1)" }, { transform: "scale(1.1)", offset: .35 }, { transform: "scale(1)" }], { duration: 260, easing: "ease-in-out" });
        showXp();
      };
    });
  }, 1100 + bonus * 130);
}
// The sound of coins landing.
let audio = null;
// Browsers allow sound only after a click or key press, so this runs on every one until it is ready.
function wakeAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!(state.sound || state.buttonSound || state.laughSound) || !Audio) return;
  if (!audio) {
    audio = new Audio();
    ["button", "laugh", "win", "drop", "tick", "hit"].forEach((name) => prepareCoin(audio, name)); // Ready before the first coin lands.
  }
  if (audio.state !== "running") audio.resume().catch(() => {});
}
// The recordings are in coin-sounds.js: "drop" is the power-up of a coin landing, "tick" is a coin being counted at the end of a lesson,
// and "hit" is the big metallic hit when the last one is counted. rate raises the pitch; level is the loudness.
const COIN_VOLUME = .8;
const coinBuffers = {};
function prepareCoin(ctx, name) {
  if (!coinBuffers[name]) {
    const bytes = Uint8Array.from(atob(COIN_CLIPS[name]), (letter) => letter.charCodeAt(0));
    coinBuffers[name] = ctx.decodeAudioData(bytes.buffer).then((buffer) => {
      // Skip the short silence that MP3 files start with, so the clink is on time.
      const start = buffer.getChannelData(0).findIndex((value) => Math.abs(value) > .02);
      return { buffer, start: Math.max(0, start) / buffer.sampleRate };
    });
  }
  return coinBuffers[name];
}
function coinSound(ctx, landsIn, name = "drop", rate = .97 + Math.random() * .06, level = 1) {
  const at = ctx.currentTime + landsIn;
  prepareCoin(ctx, name).then(({ buffer, start }) => {
    const coin = ctx.createBufferSource();
    const volume = ctx.createGain();
    coin.buffer = buffer;
    coin.playbackRate.value = rate;
    volume.gain.value = COIN_VOLUME * level;
    coin.connect(volume).connect(ctx.destination);
    coin.start(Math.max(ctx.currentTime, at), start);
  }).catch(() => {});
}
function playCoin(landsIn, name, rate, level) {
  if (!state.sound) return;
  wakeAudio();
  if (!audio) return;
  if (audio.state === "running") { coinSound(audio, landsIn, name, rate, level); return; }
  // Still waking up: play as soon as it is ready, unless that is too late to match the coin.
  const asked = performance.now();
  audio.resume().then(() => {
    const late = (performance.now() - asked) / 1000;
    if (late < landsIn + .5) coinSound(audio, Math.max(0, landsIn - late), name, rate, level);
  }).catch(() => {});
}
// The click of a button. A new one cuts the last one short, so quick tapping does not pile up.
let lastButton = null;
function playButton() {
  if (!state.buttonSound) return;
  wakeAudio();
  if (!audio) return;
  const asked = performance.now();
  Promise.all([prepareCoin(audio, "button"), audio.resume()]).then(([{ buffer, start }]) => {
    if (performance.now() - asked > 500) return;
    if (lastButton) lastButton.gain.setTargetAtTime(0, audio.currentTime, .015);
    const ding = audio.createBufferSource();
    const volume = audio.createGain();
    ding.buffer = buffer;
    volume.gain.value = BUTTON_VOLUME;
    ding.connect(volume).connect(audio.destination);
    ding.start(0, start);
    lastButton = volume;
  }).catch(() => {});
}
const BUTTON_VOLUME = .8; // The click is very short, so it needs more volume than a longer sound.
// Ayil's laugh, started by laugh() in poses.js. Browsers stay silent until the first click on the page.
function playLaugh() {
  if (!state.laughSound || !audio) return;
  const asked = performance.now();
  Promise.all([prepareCoin(audio, "laugh"), audio.resume()]).then(([{ buffer, start }]) => {
    if (performance.now() - asked > 500) return;
    const voice = audio.createBufferSource();
    const volume = audio.createGain();
    voice.buffer = buffer;
    volume.gain.value = .6;
    voice.connect(volume).connect(audio.destination);
    voice.start(audio.currentTime + .12, start);
  }).catch(() => {});
}
document.addEventListener("pointerup", wakeAudio);
document.addEventListener("keydown", wakeAudio);
document.addEventListener("animationstart", (event) => { if (event.animationName === "coin-drop") playCoin(.465, "drop", undefined, event.target.closest(".complete-card") ? .5 : 1); });
// With animations turned off the coin just appears, so the clink plays straight away.
function playStillCoin(name) { if (matchMedia("(prefers-reduced-motion: reduce)").matches) playCoin(0, name); }
function showXp() { document.getElementById("xp-count").textContent = state.xp - pendingCoins; }
function lessonName() { return isModern(activeCourse) ? activeCourse.levels[activeLevel].title : isShas(activeLevel) ? shasTitle(activeLevel) : activeCourse.pick ? tanachTitle(tanachLevels[activeLevel]) : activeCourse.levels?.[activeLevel]?.challenge ? `Challenge: ${activeCourse.levels[activeLevel].title}` : `Level ${activeLevel + 1}`; }
function renderLesson() {
  document.getElementById("app-view").className = "view-wrap lesson-view";
  const question = lesson[questionIndex];
  const count = lesson.length;
  return `<div class="lesson-top"><button class="close-lesson" data-action="exit" aria-label="Exit lesson">×</button><div class="lesson-progress"><span style="width:${Math.round((correctCount / count) * 100)}%"></span></div><span class="lesson-counter">${count - queue.length + 1}/${count}</span></div>
    <section class="lesson-content"><p class="lesson-label">${activeCourse.icon} &nbsp; ${activeCourse.title}${activeLevel === null ? "" : ` · ${lessonName()}`}${missed.includes(questionIndex) && !(answered && selectedAnswer !== question.correct) ? ' <span class="retry-tag">Second look</span>' : ""}</p><div class="ayil-tip">${ayilHead(!answered ? "" : selectedAnswer === question.correct ? "cheering" : "worried")}<div><strong>Ayil says</strong><p>${answered ? (selectedAnswer === question.correct ? "Beautiful work! Every word you learn brings the page closer." : "No worries! Learning is one step at a time. We’ll come back to this one." + costNote()) : "Take your time. Read it aloud, and trust what you know!"}</p></div></div><h1>${question.prompt}</h1>
      <div class="question-card"><p class="question-prompt">${question.cue ? `<span class="question-cue">${question.cue}</span>` : "Choose the best answer"}${question.term && isModern(activeCourse) && !question.hear && /^[\u0591-\u05ea ]+$/.test(plainText(question.term)) ? ` ${sayButton(plainText(question.term))}` : ""}</p>${question.chat ? talkSoFar(question.chat) : ""}${question.text ? textWithGaps(question.text) : ""}${question.line ? lineWords(question) : question.term ? `<div class="question-term" lang="he" dir="rtl">${question.term}</div>` : ""}
        ${question.kind ? gameBoard(question) : `<div class="answer-list ${question.letters ? "letter-answers" : ""} ${question.small ? "small-answers" : ""}">${optionOrder.map((i) => `<button class="answer-option ${selectedAnswer === i ? "selected" : ""} ${answered && i === question.correct ? "correct" : ""} ${answered && selectedAnswer === i && i !== question.correct ? "incorrect" : ""}" data-answer="${i}" ${answered ? "disabled" : ""}>${question.letters ? `<bdi>${question.options[i]}</bdi>` : question.options[i]}${celebrateNow && i === question.correct ? celebration(ANSWER_COINS) : ""}</button>`).join("")}</div>`}
        <div class="answer-bar">${answered ? `<div class="feedback ${question.partly ? "almost" : selectedAnswer === question.correct ? "good" : "try-again"}">${selectedAnswer === question.correct ? question.praise || "Correct! " : question.praise || "Not quite. "}${question.note}${selectedAnswer === question.correct ? "" : `<span class="phone-note">${costNote()}</span>`}</div>` : ""}
        <div class="check-row">${lessonXp || coinChange < 0 ? coinStack(lessonXp, coinChange > 0 ? 1 : 0, celebrateNow ? 2.4 : .1, coinChange < 0) : ""}<button class="check-button" data-action="${answered ? "next" : "check"}" ${!answered && selectedAnswer === null ? "disabled" : ""}>${answered ? (queue.length === 1 && selectedAnswer === question.correct ? "Finish lesson" : "Continue") : question.passive ? (question.kind === "daf" ? "Start the questions" : "Got it") : "Check answer"}</button></div></div>
      </div>
      ${question.passive ? "" : markRow()}
      <div class="lesson-age">${ageChip()}</div>
    </section>`;
}
function renderWords() {
  document.getElementById("app-view").className = "view-wrap";
  return `<div class="welcome-row"><div><p class="eyebrow">YOUR PERSONAL COLLECTION</p><h1>Word bank</h1><p class="welcome-subtitle">Words and phrases from your learning path.</p></div><div class="goal-pill"><span>▤</span> ${wordBank.length} starter words</div></div>
    <div class="simple-card"><div class="bank-list">${wordBank.map((word) => `<div class="bank-item"><div><div class="hebrew" lang="he" dir="rtl">${word.hebrew}</div><div class="word-translit">${word.transliteration}</div></div><div class="meaning">${word.meaning}</div></div>`).join("")}</div></div>
    ${dikdukBankCard()}
    <div class="support-grid"><article class="support-card"><span>🔊</span><div><h3>Say it out loud</h3><p>Practice sounding out each word before checking its meaning.</p></div></article><article class="support-card"><span>✍️</span><div><h3>Look for the pattern</h3><p>Notice roots and endings as new words appear.</p></div></article><article class="support-card"><span>📖</span><div><h3>Meet it in context</h3><p>Words become easier when you find them on the page.</p></div></article></div>`;
}
function renderProgress() {
  document.getElementById("app-view").className = "view-wrap";
  return `<div class="welcome-row"><div><p class="eyebrow">EVERY WORD ADDS UP</p><h1>Your progress</h1><p class="welcome-subtitle">Keep showing up, and the page gets clearer.</p></div></div>
    <div class="progress-tiles"><div class="progress-tile"><strong>${state.xp}</strong><span>Total XP earned</span></div><div class="progress-tile"><strong>${state.streak} 🔥</strong><span>Day streak</span></div><div class="progress-tile"><strong>${(isModernSide() ? modernCourses : courses).filter((course) => state.completed.includes(course.id)).length} / ${(isModernSide() ? modernCourses : courses).length}</strong><span>Lessons complete</span></div></div>
    <div class="simple-card"><h2 style="margin:0 0 16px;font-size:16px">Learning path</h2><div class="path-list">${(isModernSide() ? modernCourses : courses).map((course, index) => {
      const done = state.completed.includes(course.id);
      const unlocked = isModern(course) ? modernOpen(index) : unitOpen(index);
      return `<article class="path-card ${unlocked ? "" : "locked"}" ${unlocked ? `data-start="${course.id}" role="button" tabindex="0"` : ""}><div class="path-icon tone-${course.tone}">${course.icon}</div><div class="path-info"><h3>${course.title}</h3><p>${done ? "Lesson complete" : unlocked ? course.subtitle : "Complete the previous step to unlock"}</p></div><span class="path-arrow">${done ? "✓" : unlocked ? "›" : "🔒"}</span></article>`;
    }).join("")}</div></div>`;
}
function renderLeagues() {
  document.getElementById("app-view").className = "view-wrap";
  return `<div class="welcome-row"><div><p class="eyebrow">LEARN A LITTLE, GROW TOGETHER</p><h1>Leagues</h1><p class="welcome-subtitle">A friendly study group to keep your learning going.</p></div></div>
    <div class="simple-card"><h2 style="margin:0 0 5px;font-size:16px">Zera דְּעַת · Opening week</h2><p style="margin:0 0 17px;color:#829089;font-size:12px">Your weekly practice group</p><ol class="leaderboard-list">${leagueStandings().map((row, i) => `<li class="${row.you ? "you" : ""}"><span><b>${i + 1}.</b> ${row.name}</span><strong>${row.xp} XP</strong></li>`).join("")}</ol></div>`;
}
function renderProfile() {
  document.getElementById("app-view").className = "view-wrap";
  return `<div class="welcome-row"><div><p class="eyebrow">YOUR LEARNING JOURNEY</p><h1>My profile</h1><p class="welcome-subtitle">Every little step counts.</p></div></div><div class="simple-card profile-card">${ayilFigure()}<div><h2>Ayil’s study group</h2><p>Learning Torah Hebrew one word at a time</p>${ageChip()}</div></div>${renderProgress()}`;
}
function renderSettings() {
  document.getElementById("app-view").className = "view-wrap";
  return `<div class="welcome-row"><div><p class="eyebrow">MAKE LESHONI YOURS</p><h1>Settings</h1><p class="welcome-subtitle">Your learning preferences on this device.</p></div></div>${teacherCard()}${logCard()}<div class="simple-card settings-card"><div><strong>Type of Hebrew</strong><span>Lashon is the Hebrew of the Torah. Modern is everyday Hebrew, for talking, in 13 lessons that go from the first words to fluent conversation. Each one is its own program with its own progress.</span></div><div class="language-switch" role="group" aria-label="Type of Hebrew">${[["modern", "Modern"], ["lashon", "Lashon"]].map(([id, label]) => `<button class="language-option ${state.side === id ? "selected" : ""}" data-side="${id}" aria-pressed="${state.side === id}">${label}</button>`).join("")}</div></div><div class="simple-card settings-card"><div><strong>Save my progress</strong><span>Lessons, XP, and streak are saved on this device.</span></div><span class="settings-on">ON</span></div><div class="simple-card settings-card age-setting"><div><strong>Age</strong><span>${state.ageGroup ? ageRule().rule : "Choose an age to set how coins work."}</span></div>${ageButtons()}</div><div class="simple-card settings-card"><div><strong>Coin sound</strong><span>Plays when a coin lands on your stack, with a jingle for the first right answer of a lesson.</span></div><div class="sound-buttons">${state.sound ? `<button class="sound-test" data-action="test-sound">▶ Test</button>` : ""}<button class="sound-switch" data-action="toggle-sound" role="switch" aria-checked="${state.sound}" aria-label="Coin sound">${state.sound ? "ON" : "OFF"}</button></div></div><div class="simple-card settings-card"><div><strong>Button sound</strong><span>Plays when you press a button on the trail.</span></div><button class="sound-switch" data-action="toggle-button-sound" role="switch" aria-checked="${state.buttonSound}" aria-label="Button sound">${state.buttonSound ? "ON" : "OFF"}</button></div><div class="simple-card settings-card"><div><strong>Ayil’s laugh</strong><span>Plays when you point at Ayil or tap him.</span></div><button class="sound-switch" data-action="toggle-laugh-sound" role="switch" aria-checked="${state.laughSound}" aria-label="Ayil’s laugh">${state.laughSound ? "ON" : "OFF"}</button></div><div class="simple-card settings-card"><div><strong>Hebrew display</strong><span>Hebrew words include vowel marks (${inWording("{nikud|nekudos}")}) while you learn.</span></div><span lang="he" dir="rtl">אָב</span></div><div class="simple-card settings-card testing-card"><div><strong>Unlock everything <em>Temporary</em></strong><span>For testing: opens every unit and level. Turn it off to see the normal locks again.</span></div><button class="sound-switch" data-action="toggle-unlock" role="switch" aria-checked="${state.unlockAll}" aria-label="Unlock everything">${state.unlockAll ? "ON" : "OFF"}</button></div><p class="app-version">Leshoni version <b>${APP_VERSION}</b> · ${APP_UPDATED}</p>`;
}
function renderAge() {
  document.getElementById("app-view").className = "view-wrap";
  return `<div class="lesson-content simple-card complete-card age-card">${ayilHead("")}<h1>How old are you?</h1><p>Ayil uses this to make the coins fair for you. It stays on this device, and you can change it any time.</p>${ageButtons()}</div>`;
}
function renderLevels() {
  document.getElementById("app-view").className = "view-wrap home-view levels-view";
  const next = nextLevel(openUnit);
  const stops = openUnit.levels.map((level, i) => {
    const done = levelsDone(openUnit).includes(i);
    const open = levelOpen(openUnit, i);
    const current = i === next && !done;
    return `<div class="path-stop ${open ? "unlocked" : "locked"} ${done ? "done" : ""} ${current ? "current" : ""} ${level.challenge ? "challenge" : ""}">
      <button class="path-node" ${open ? `data-start="${openUnit.id}" data-level="${i}"` : "disabled"} aria-label="${open ? `Start ${level.challenge ? "challenge" : `level ${i + 1}`}, ${level.title}` : `${level.challenge ? "Challenge" : `Level ${i + 1}`}, ${level.title}, locked`}">${done ? "✓" : !open ? "<span>Almost<br />there</span>" : current ? "Go" : level.challenge ? "★" : i + 1}</button>
      <div class="path-stop-label"><span>${level.challenge ? `CHALLENGE ${i + 1 - lessonCount(openUnit)}` : `LEVEL ${i + 1}`}</span><strong>${level.title}</strong><small lang="he" dir="rtl">${level.preview || level.letters.map((letter) => letter.ch).join(" ")}</small></div>
      ${sillyAt(i, openUnit.levels.length)}
    </div>`;
  });
  return `<section class="landing-main">
    <div class="unit-heading levels-heading"><div><span class="unit-kicker">CHOOSE A LEVEL</span><h2>${openUnit.title}</h2><p>${openUnit.id === "keriah" ? "Read out loud with your teacher." : openUnit.id === "dikduk" ? "Learn a rule, then practice it on words from the Torah." : openUnit.id === "gemara" ? "Every lesson has new words and different kinds of questions." : "The questions change each time you play."}</p>${openUnit.id === "keriah" ? gradeChip() : ""}</div><button class="guide-button" data-action="home">Back</button></div>
    ${["keriah", "gemara"].includes(openUnit.id) ? shasBanner(openUnit.id) : ""}
    <div class="path-map" aria-label="${openUnit.title} levels">${stops.join("")}<div class="ayil-path-buddy">${ayilFigure()}<span>I'm with you!<br /><strong>— Ayil</strong></span></div></div>
    ${openUnit.id === "gemara" ? `<p class="word-credit">Gemara words vocalized by Dicta: The Israel Center for Text Analysis (www.dicta.org.il), CC BY-SA</p>` : ""}
  </section>`;
}
function renderComplete() {
  document.getElementById("app-view").className = "view-wrap";
  const count = lesson.length;
  const firstTry = count - missed.length;
  return `<div class="lesson-content simple-card complete-card"><div class="complete-top">${ayilHead("cheering complete-ayil")}${coinStack(lessonXp, BONUS_COINS, .3)}</div><p class="lesson-label">LESSON COMPLETE</p><h1>Look at you, learning!</h1><p>You finished ${activeCourse.title}${activeLevel === null ? "" : activeCourse.pick || isShas(activeLevel) || isModern(activeCourse) ? `: ${lessonName()}` : activeCourse.levels[activeLevel].challenge ? `, challenge: ${activeCourse.levels[activeLevel].title}` : `, level ${activeLevel + 1}`}. ${missed.length ? `You got ${firstTry} of ${count} right the first time, and came back for the rest.` : `You got all ${count} right the first time!`}</p><div class="xp-math"><span>Right answers <b>+${lessonXp - BONUS_COINS + lostCoins}</b></span>${lostCoins ? `<span class="lost">${lostCoins === 1 ? "Mistake" : "Mistakes"} <b>−${lostCoins}</b></span>` : ""}<span>Finishing bonus <b>+${BONUS_COINS}</b></span></div><div class="earned-xp">✦ <span id="coin-tally">+${lessonXp} XP</span></div><p class="total-line">${lostTotal ? `<b>−${lostTotal} XP</b> taken from your total for mistakes. ` : ""}Your total is now <strong>${state.xp} XP</strong>.</p>${activeCourse === talkCourse ? `<button class="check-button" data-talk-topic="${talkAt.topic}">Another conversation</button> <button class="check-button quiet" data-talks="open">Pick a subject</button>` : isModern(activeCourse) ? `${activeLevel < CHECK_LEVEL ? `<button class="check-button" data-start="${activeCourse.id}" data-level="${activeLevel + 1}">Next step</button> ` : activeLevel === CHECK_LEVEL && modernCourses[activeCourse.gradeIndex + 1] ? `<button class="check-button" data-modern-grade="${activeCourse.gradeIndex + 1}">On to ${gradeTitle(activeCourse.gradeIndex + 1)}</button> ` : `<button class="check-button" data-start="${activeCourse.id}" data-level="${activeLevel}">More</button> `}<button class="check-button quiet" data-modern-grade="${activeCourse.gradeIndex}">Back to ${activeCourse.title}</button>` : isShas(activeLevel) ? shasNextButtons() : activeCourse.pick ? `<button class="check-button" data-start="${activeCourse.id}" data-level="${activeLevel}">Play again</button> <button class="check-button quiet" data-start="${activeCourse.id}">Pick another</button>` : activeLevel !== null && activeLevel + 1 < activeCourse.levels.length ? `<button class="check-button" data-start="${activeCourse.id}" data-level="${activeLevel + 1}">Next level</button> <button class="check-button quiet" data-action="home">Back to learning</button>` : isHistory(activeCourse) ? `<button class="check-button" data-view="history">Back to the map</button>` : `<button class="check-button" data-action="home">Back to learning</button>`}</div>`;
}
// A page can stay open for days, so it looks for a new version by itself: when it comes back to the front, and when a lesson is over. It opens
// the new version on the main page only, never in the middle of a lesson. Progress is saved on the device and stays.
let newVersion = "", lastLook = 0;
function lookForUpdate() {
  if (!location.protocol.startsWith("http") || newVersion || Date.now() - lastLook < 60000) return;
  lastLook = Date.now();
  fetch(`index.html?look=${lastLook}`, { cache: "no-store" }).then((answer) => (answer.ok ? answer.text() : "")).then((page) => {
    const [, found = ""] = page.match(/app\.js\?v=([\d.]+)/) || [];
    if (found && found !== APP_VERSION && new URLSearchParams(location.search).get("v") !== found) { newVersion = found; openNewVersion(); }
  }).catch(() => {});
}
function openNewVersion() { if (newVersion && !activeCourse && activeView === "home" && !document.querySelector("dialog[open]")) location.replace(`${location.pathname}?v=${newVersion}`); }
document.addEventListener("visibilitychange", () => { if (!document.hidden) lookForUpdate(); });
function render() {
  lookForUpdate();
  if (newVersion) openNewVersion();
  refreshDay();
  if (!activeCourse) pendingCoins = 0;
  const root = document.getElementById("app-view");
  document.body.dataset.screen = activeCourse?.id === "phrases" || (activeCourse?.id === "chumash" && tanachLevels[activeLevel].ask) ? "lesson" : ""; // modern-phone.css fits these lessons to a phone too
  if (activeCourse) root.innerHTML = questionIndex >= lesson.length ? renderComplete() : renderLesson();
  else if (activeView === "age") root.innerHTML = renderAge();
  else if (activeView === "levels") root.innerHTML = renderLevels();
  else if (activeView === "dikduk") root.innerHTML = renderDikduk();
  else if (activeView === "tanach") root.innerHTML = renderTanach();
  else if (activeView === "shas") root.innerHTML = renderShas();
  else if (activeView === "grade") root.innerHTML = renderGrade();
  else if (activeView === "reading") root.innerHTML = renderReading();
  else if (activeView === "grid") { root.innerHTML = renderGrid(); countGrid(); }
  else if (activeView === "history") root.innerHTML = renderHistory();
  else if (activeView === "words") root.innerHTML = renderWords();
  else if (activeView === "progress") root.innerHTML = renderProgress();
  else if (activeView === "leagues") root.innerHTML = renderLeagues();
  else if (activeView === "profile") root.innerHTML = renderProfile();
  else if (activeView === "modern-grade") root.innerHTML = renderModernGrade();
  else if (activeView === "talks") root.innerHTML = renderTalks();
  else if (activeView === "plans") root.innerHTML = renderPlans();
  else if (activeView === "dictionary") root.innerHTML = renderDictionary();
  else if (activeView === "typing") root.innerHTML = renderTyping();
  else if (activeView === "log") root.innerHTML = renderLog();
  else if (activeView === "settings") root.innerHTML = renderSettings();
  else root.innerHTML = renderHome();
  fitTalk();
  showXp();
  document.getElementById("streak-count").textContent = state.streak;
  if (activeView === "history" && !activeCourse) afterHistory();
  drawPath();
  startPoses();
}
function startLesson(id, level = null) {
  const course = [...courses, ...historyUnits, ...modernCourses, talkCourse].find((item) => item.id === id);
  if (!course) return;
  document.getElementById("history-dialog").close();
  const index = courses.indexOf(course);
  if (isModern(course) ? !modernOpen(course.gradeIndex) : isHistory(course) ? !historyOpen(historyUnits.indexOf(course)) : !unitOpen(index)) {
    showToast("Finish the previous lesson to unlock this one.");
    return;
  }
  if (id === "keriah" && !state.grade) { openGrade(); return; }
  if (!state.ageGroup) {
    pendingStart = [id, level];
    activeCourse = null;
    activeView = "age";
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (isShas(level) && level !== "common" && !gemaraShas[shasPlace(level).id]) { loadShas(shasPlace(level).id, () => startLesson(id, level)); return; }
  if (course === talkCourse && !talkBank) { loadTalks(() => startLesson(id, level)); return; }
  if (isModern(course) && !dictionary) { loadDictionary(() => startLesson(id, level)); return; }
  if (isModern(course) && (level === null || !levelOpen(course, level))) { modernGrade = course.gradeIndex; setActiveView("modern-grade"); return; }
  if (course.levels && (level === null || !levelOpen(course, level))) {
    if (course.pick) { course.pick(); window.scrollTo(0, 0); return; }
    openUnit = course;
    activeCourse = null;
    activeView = "levels";
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (id === "keriah") { openKeriahLevel(level); return; }
  if (id === "dikduk" && !dikdukReady) { openDikduk(level); return; }
  if (isModern(course)) modernGrade = course.gradeIndex;
  activeView = course === talkCourse ? "talks" : isModern(course) ? "modern-grade" : isHistory(course) ? "history" : isShas(level) ? "shas" : course.pick ? "tanach" : course.levels ? "levels" : "home";
  openUnit = course;
  activeCourse = course;
  activeLevel = level;
  lesson = course.makeLesson ? course.makeLesson(level) : course.lesson;
  queue = lesson.map((_, i) => i);
  // The first time through follows the teaching order; after that the order is mixed up.
  if (state.completed.includes(course.id) && !isModern(course) && lesson[0].kind !== "race") queue = shuffled(queue);
  missed = [];
  questionIndex = queue[0];
  selectedAnswer = null;
  answered = false;
  coinChange = 0;
  totalChange = 0;
  celebrateNow = false;
  correctCount = 0;
  lessonXp = 0;
  lostCoins = 0;
  lostTotal = 0;
  celebrated = false;
  pendingCoins = 0;
  shuffleOptions();
  render();
  window.scrollTo(0, 0);
}
function answerQuestion(answerIndex) {
  if (answered) return;
  selectedAnswer = answerIndex;
  render();
}
function checkAnswer() {
  if (selectedAnswer === null || answered) return;
  if (lesson[questionIndex].passive) { answered = true; correctCount += 1; nextQuestion(); window.scrollTo(0, 0); return; } // Something to read or say, not a question.
  answered = true;
  if (lesson[questionIndex].chat) sayInTalk(lesson[questionIndex]);
  const question = lesson[questionIndex], right = selectedAnswer === question.correct;
  if (right && question.kind === "build" && question.wide && game.built.map((i) => question.tiles[i]).join("") !== question.answer) question.praise = "Right! You can say it that way too. ";
  if (!right && question.kind) question.partly = partlyRight(question);
  if (question.partly) question.praise = question.partly.almost ? "Almost! One word is out of place. " : `Partly right: ${question.partly.done} of ${question.partly.all} ${question.partly.what}. `;
  if (question.partly?.almost) question.correct = selectedAnswer; // It counts, and does not come back.
  if (selectedAnswer === question.correct) {
    correctCount += 1;
    coinChange = missed.includes(questionIndex) ? ageRule().retry : ANSWER_COINS;
    if (coinChange) earnXp(coinChange);
    celebrateNow = coinChange > 0 && !celebrated && !question.partly;
    if (celebrateNow) celebrated = true;
    state.todayExercises += 1;
  } else {
    if (!missed.includes(questionIndex)) missed.push(questionIndex);
    logMissed();
    coinChange = question.partly ? 0 : -Math.min(ageRule().take, lessonXp);
    if (coinChange) loseCoins(-coinChange);
    totalChange = question.partly ? 0 : Math.min(ageRule().takeTotal, Math.max(0, state.xp - lessonXp));
    state.xp -= totalChange;
    lostTotal += totalChange;
  }
  saveState();
  render();
  // The first right answer of a lesson gets a jingle along with its celebration. The coin lands as it ends.
  if (celebrateNow) playCoin(0, "win", 1);
  else if (coinChange > 0) playStillCoin();
  flashXpLoss();
}
function nextQuestion() {
  if (!answered) return;
  leaveQuestion();
  const wasRight = selectedAnswer === lesson[questionIndex].correct;
  queue.shift();
  if (!wasRight) queue.push(questionIndex);
  questionIndex = queue.length ? queue[0] : lesson.length;
  selectedAnswer = null;
  answered = false;
  coinChange = 0;
  totalChange = 0;
  celebrateNow = false;
  if (questionIndex >= lesson.length) {
    if (activeLevel !== null) state.levelsDone[activeCourse.id] = [...new Set([...levelsDone(activeCourse), activeLevel])];
    if (activeLevel === null || unitPassed(activeCourse)) {
      if (!state.completed.includes(activeCourse.id)) {
        state.completed.push(activeCourse.id);
        if (isHistory(activeCourse)) justCompleted = activeCourse.id;
      }
      // A unit opened early with "Unlock everything" does not open the ones before the next one.
      if (courses.includes(activeCourse) && courses.indexOf(activeCourse) <= state.unlockedThrough) state.unlockedThrough = Math.max(state.unlockedThrough, courses.indexOf(activeCourse) + 1);
    }
    if (isShas(activeLevel)) finishShas();
    if (activeCourse === talkCourse) finishTalk();
    earnXp(BONUS_COINS);
    recordLessonDay();
    saveState();
  } else shuffleOptions();
  render();
  if (questionIndex >= lesson.length) { playStillCoin("hit"); countCoins(); }
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
// Home page buttons finish their press animation before the page changes.
const PRESS_MS = 240; // Long enough to see the glow flare up.
// The gold glow of the forest buttons (forest-button.css) sits where the pointer is.
const lightButton = (event) => {
  const button = event.target.closest?.(".check-button, .guide-button, .primary-button, .forest, .path-node, .map-node, .city-node");
  if (!button) return;
  const box = button.getBoundingClientRect();
  button.style.setProperty("--x", `${Math.round(event.clientX - box.left)}px`);
  button.style.setProperty("--y", `${Math.round(event.clientY - box.top)}px`);
};
document.addEventListener("pointermove", lightButton, { passive: true });
document.addEventListener("pointerdown", lightButton, { passive: true });
const PRESS_ROUND_MS = 260; // Half going down, half coming up.
document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a[data-view], [data-start], .path-card");
  if (!target) return;
  if (target.matches(".path-node")) playButton(); // Only the buttons on the trail make a sound.
  const animated = target.matches(".path-node, .map-node, .review-banner, .skip-banner, .guide-button");
  if (!animated || matchMedia("(prefers-reduced-motion: reduce)").matches) { handleClick(target); return; }
  if (target.classList.contains("pressed")) return;
  if (target.matches(".path-node, .map-node")) { pressRound(target); return; }
  target.classList.remove("released");
  target.classList.add("pressed");
  setTimeout(() => {
    target.classList.remove("pressed");
    target.classList.add("released");
    if (target.isConnected) handleClick(target);
  }, PRESS_MS);
});
// A round button goes down, comes up again, and then opens the lesson.
function pressRound(button) {
  button.classList.add("pressed");
  setTimeout(() => button.classList.remove("pressed"), PRESS_ROUND_MS / 2);
  setTimeout(() => { if (button.isConnected) handleClick(button); }, PRESS_ROUND_MS);
}
function handleClick(target) {
  if (handleTeacherClick(target) || handleLogClick(target) || handleModernClick(target) || handleTypingClick(target)) return;
  if (target.dataset.age) { saveAge(target.dataset.age); return; }
  if (target.dataset.action === "toggle-button-sound") {
    state.buttonSound = !state.buttonSound;
    saveState();
    render();
    document.querySelector("[data-action=toggle-button-sound]").focus({ preventScroll: true });
    return;
  }
  if (target.dataset.action === "toggle-laugh-sound") {
    state.laughSound = !state.laughSound;
    saveState();
    render();
    document.querySelector("[data-action=toggle-laugh-sound]").focus({ preventScroll: true });
    return;
  }
  if (target.dataset.action === "toggle-unlock") {
    state.unlockAll = !state.unlockAll;
    saveState();
    render();
    document.querySelector("[data-action=toggle-unlock]").focus({ preventScroll: true });
    return;
  }
  if (target.dataset.action === "test-sound") { playCoin(0); return; }
  if (target.dataset.action === "toggle-sound") {
    state.sound = !state.sound;
    saveState();
    render();
    document.querySelector("[data-action=toggle-sound]").focus({ preventScroll: true });
    playCoin(0);
    return;
  }
  if (target.dataset.action === "change-age") { openAgeDialog(); return; }
  if (target.dataset.action === "close-age") { document.getElementById("age-dialog").close(); return; }
  if (handleHistoryClick(target) || handleGridClick(target) || handleKeriahClick(target) || handleDikdukClick(target) || handleGameClick(target) || handleTanachClick(target) || handleShasClick(target)) return;
  if (target.dataset.view) { setActiveView(target.dataset.view); return; }
  if (target.dataset.start) { startLesson(target.dataset.start, target.dataset.level === undefined ? null : /^\d+$/.test(target.dataset.level) ? Number(target.dataset.level) : target.dataset.level); return; }
  if (target.dataset.answer !== undefined) { answerQuestion(Number(target.dataset.answer)); return; }
  if (target.dataset.action === "check") { checkAnswer(); return; }
  if (target.dataset.action === "next") { nextQuestion(); return; }
  if (target.dataset.action === "exit") { leaveQuestion(); activeCourse = null; render(); return; }
  if (target.dataset.action === "home") { activeCourse = null; setActiveView("home"); }
  if (target.dataset.action === "skip-basics") {
    state.skipBasics = true;
    state.unlockedThrough = Math.max(state.unlockedThrough, 2);
    saveState();
    showToast("Welcome back! Your path now starts with Keriah. The basics are still here whenever you need them.");
    render();
    return;
  }
  if (target.dataset.action === "guide") {
    showToast(`Ayil’s tip: ${currentGuideTip()}`);
    return;
  }
}
document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("path-card") && event.target.dataset.start) {
    event.preventDefault();
    handleClick(event.target);
  }
});
document.getElementById("sidebar-version").textContent = `Version ${APP_VERSION}`;
["ayil-head.gif", "ayil-excited.gif", "ayil-heads.webp", "ayil-laugh30.webp"].forEach((src) => { new Image().src = src; });
moveOldTyping();
applySide();
render();

function currentGuideTip() {
  const course = courses.find((item, index) => !state.completed.includes(item.id) && index <= state.unlockedThrough && (!state.skipBasics || index >= 2)) || courses[0];
  return course.id === "aleph-beis" ? "Letters are building blocks—say each one out loud." : "Take your time. Read it aloud, and trust what you know!";
}
