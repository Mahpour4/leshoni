// Keriah: the learner says their grade, and that decides which words are on the ten levels. Each level is read out loud
// with a teacher: tap a word after reading it and it turns blue. The words are in keriah-words.js.
const grades = [
  { id: "K", set: "k" }, { id: "1", set: "first" }, { id: "2", set: "early" }, { id: "3", set: "early" }, { id: "4", set: "early" },
  { id: "5", set: "fifth" }, { id: "6", set: "middle" }, { id: "7", set: "middle" }, { id: "8", set: "middle" },
  { id: "9", set: "high" }, { id: "10", set: "high" }, { id: "11", set: "high" }, { id: "12", set: "high" }
];
const gradeAbout = {
  k: "Mouth warm-up sounds, then easy words up to Parashat Mishpatim",
  first: "Words from {Bereishit|Bereishis||} and Noach",
  early: "Words up to Parashat Mishpatim",
  fifth: "Words up to Parashat Mishpatim, then Gemara words",
  middle: "Words from the end of {Shemot|Shemos||}, Vayikra and Bamidbar, then Gemara words",
  high: "Words from Devarim, then Gemara words"
};
function gradeInfo() { return grades.find((grade) => grade.id === state.grade); }
function keriahSet() { return gradeInfo()?.set || "early"; }
function keriahCourse() { return courses.find((course) => course.id === "keriah"); }
// Each level has 15 words to start with, and a bigger bank that Shuffle deals new ones from.
function keriahLevels() {
  const set = keriahSet();
  const levels = keriahSets[set].map((level, i) => ({ ...level, bank: [...level.words, ...keriahMore[set][i]] }));
  // The Gemara level has its own big bank, which Review mix leaves out so that it does not take over.
  const gemara = (level) => [...level.words, ...gemaraBank.filter(([word]) => !level.words.some((mine) => mine[0] === word)).map(([word, meaning]) => [word, meaning, "", "Gemara"])];
  return levels.map((level) => {
    const bank = level.title === "Review mix" ? [...level.words, ...levels.slice(0, -1).flatMap((other) => other.bank).filter((word) => !level.words.some((mine) => mine[0] === word[0]))] : level.title === "Gemara words" ? gemara(level) : level.bank;
    return {
      title: level.title, focus: level.focus, preview: level.words.slice(0, 3).map((word) => word[0]).join("  "),
      words: (bank.some(allowedWord) ? bank.filter(allowedWord) : bank).map(([hebrew, meaning, category, from]) => ({ hebrew, meaning: styleMeaning(meaning), category, from: from && inBase(from) }))
    };
  });
}
const KERIAH_PAGE = 15;
let keriahOrder = []; // the words on the page, by their place in the level's bank
let keriahRead = new Set();
let keriahSeen = new Set(); // already dealt, so that Shuffle gets through the whole bank before repeating
function dealKeriah() {
  const all = keriahPage().words.map((_, i) => i);
  const fresh = shuffled(all.filter((i) => !keriahSeen.has(i))).slice(0, KERIAH_PAGE);
  if (fresh.length < KERIAH_PAGE) {
    // The bank is used up: start it again, without the words that are on the page now.
    const left = all.filter((i) => !fresh.includes(i));
    const again = [...shuffled(left.filter((i) => !keriahOrder.includes(i))), ...shuffled(left.filter((i) => keriahOrder.includes(i)))];
    fresh.push(...again.slice(0, KERIAH_PAGE - fresh.length));
    keriahSeen = new Set();
  }
  fresh.forEach((i) => keriahSeen.add(i));
  keriahOrder = fresh;
  keriahRead = new Set();
}
// The level that is open, or the perek that was picked (shas.js).
function keriahPage() { return keriahPick ? shasReading() : openUnit.levels[activeLevel]; }
function openKeriahPick(perek) {
  keriahPick = perek;
  openKeriahPage(perek);
}
function openKeriahLevel(index) {
  keriahPick = "";
  openKeriahPage(index);
}
function openKeriahPage(index) {
  openUnit = keriahCourse();
  activeLevel = index;
  activeView = "reading";
  keriahOrder = keriahPage().words.map((_, i) => i).slice(0, KERIAH_PAGE);
  keriahSeen = new Set(keriahOrder);
  keriahRead = new Set();
  render();
  window.scrollTo(0, 0);
}
function openGrade() {
  activeCourse = null;
  activeView = "grade";
  render();
  window.scrollTo(0, 0);
}
function renderGrade() {
  document.getElementById("app-view").className = "view-wrap";
  const buttons = grades.map((grade) => `<button class="age-button ${grade.id === state.grade ? "selected" : ""}" data-grade="${grade.id}">${grade.id === "K" ? "Kindergarten" : `Grade ${grade.id}`}</button>`).join("");
  return `<div class="lesson-content simple-card complete-card age-card grade-card">${ayilHead("")}<h1>What grade are you in?</h1><p>Ayil picks your Keriah words from it. You can change it any time.</p><div class="grade-buttons">${buttons}</div><button class="text-button" data-action="home">Back</button></div>`;
}
function gradeChip() { return `<button class="age-chip" data-action="change-grade">Grade ${state.grade} · <b>Change</b></button>`; }
function wordCard(i) {
  const word = keriahPage().words[i];
  const read = keriahRead.has(i);
  const from = word.from && word.from !== "Gemara" ? parashaTitle(word.from) : ""; // Gemara words show no source.
  // How many letters the longest word has, so that the type can be as big as fits the card.
  const longest = Math.max(3, ...word.hebrew.split(" ").map((part) => part.replace(/[^\u05d0-\u05ea]/g, "").length));
  const whole = word.hebrew.replace(/[^\u05d0-\u05ea ]/g, "").length;
  const letters = whole <= 9 ? Math.max(longest, whole) : longest; // A short phrase stays on one line.
  return `<button class="word-box" data-word="${i}" aria-pressed="${read}"><span lang="he" dir="rtl" style="--letters:${letters}">${word.hebrew}</span>${read && word.meaning ? `<strong>${word.meaning}</strong>` : ""}${read && from ? `<small>${from}</small>` : ""}</button>`;
}
function renderReading() {
  document.getElementById("app-view").className = "view-wrap reading-view";
  const level = keriahPage();
  const done = keriahRead.size === keriahOrder.length;
  const next = keriahPick ? nextShas(keriahPick) : activeLevel + 1 < openUnit.levels.length;
  return `<section class="reading">
    <div class="unit-heading levels-heading"><div><span class="unit-kicker">KERIAH · ${keriahPick ? "GEMARA" : `GRADE ${state.grade} · LEVEL ${activeLevel + 1}`}</span><h2>${level.title}</h2><p>${level.focus}</p></div><button class="guide-button" data-action="reading-back">Back</button></div>
    <div class="reading-tools"><span>${done ? `<b>${keriahPick ? "You read them all!" : "Level passed!"}</b>` : `Read each word out loud, then tap it · <b>${keriahRead.size} of ${keriahOrder.length}</b>`}</span><button class="teacher-button" data-action="shuffle-words">Shuffle</button></div>
    <div class="word-boxes" dir="rtl">${keriahOrder.map(wordCard).join("")}</div>
    ${keriahPick || level.title === "Gemara words" ? `<p class="word-credit">Gemara text vocalized by Dicta: The Israel Center for Text Analysis (www.dicta.org.il), CC BY-SA</p>` : ""}
    ${done ? `<button class="primary-button" data-action="${next ? "next-reading" : "reading-back"}">${keriahPick ? (next ? `Next ${perekWord().toLowerCase()}` : "Pick another") : next ? "Next level" : "Back to the trail"}</button>` : ""}
  </section>`;
}
// The first time every word on a level has been read, the level counts, and pays the same bonus as a finished lesson.
function passKeriahLevel() {
  const course = openUnit;
  if (levelsDone(course).includes(activeLevel)) return;
  state.levelsDone[progressKey(course)] = [...levelsDone(course), activeLevel];
  if (nextLevel(course) === -1) {
    if (!state.completed.includes(course.id)) state.completed.push(course.id);
    if (courses.indexOf(course) <= state.unlockedThrough) state.unlockedThrough = Math.max(state.unlockedThrough, courses.indexOf(course) + 1);
  }
  earnXp(BONUS_COINS);
  pendingCoins = 0;
  recordLessonDay();
  saveState();
  playStillCoin("hit");
  showToast(`${keriahPick ? "Well read!" : "Level passed!"} +${BONUS_COINS} XP`);
}
function handleKeriahClick(target) {
  if (target.dataset.grade) {
    state.grade = target.dataset.grade;
    saveState();
    applyWording();
    openUnit = keriahCourse();
    activeView = "levels";
    render();
    window.scrollTo(0, 0);
  } else if (target.dataset.word) {
    const i = Number(target.dataset.word);
    if (!keriahRead.delete(i)) keriahRead.add(i);
    if (keriahRead.size === keriahOrder.length) passKeriahLevel();
    render();
    document.querySelector(`[data-word="${i}"]`).focus({ preventScroll: true });
  } else if (target.dataset.action === "shuffle-words") {
    dealKeriah();
    render();
  } else if (target.dataset.action === "change-grade") openGrade();
  else if (target.dataset.action === "reading-back") { if (keriahPick) openShas("keriah"); else { activeView = "levels"; render(); window.scrollTo(0, 0); } }
  else if (target.dataset.action === "next-reading") { if (keriahPick) openKeriahPick(nextShas(keriahPick)); else openKeriahLevel(activeLevel + 1); }
  else return false;
  return true;
}
