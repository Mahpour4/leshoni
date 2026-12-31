// The reading grid for learners under 8, read aloud with a teacher. Every box has a different letter with the same vowel.
// The letters are in five rows, by the part of the mouth that makes them. This is the traditional order, from Sefer Yetzirah.
const mouthPlaces = [
  { id: "throat", name: "Throat", letters: "אהחע", tip: "Made deep at the back" },
  { id: "palate", name: "Roof of the mouth", letters: "גיכק", tip: "The tongue lifts to the top" },
  { id: "tongue", name: "Tongue", letters: "דטלנת", tip: "The tip of the tongue taps" },
  { id: "teeth", name: "Teeth", letters: "זסשרצ", tip: "The air goes past the teeth" },
  { id: "lips", name: "Lips", letters: "בומפ", tip: "The lips do the work" }
];
// skip: letters left out because the vowel is written with a vav, which would make a second vav hard to read.
const gridVowelText = [
  { id: "kamatz", mark: "\u05B8", name: "{Kamatz|Komatz}", sound: "{ah|aw||aw}" },
  { id: "patach", mark: "\u05B7", name: "Patach", sound: "ah" },
  { id: "tzere", mark: "\u05B5", name: "{Tzere|Tzeirei}", sound: "{eh|ay||ay}" },
  { id: "segol", mark: "\u05B6", name: "Segol", sound: "{eh|||a}" },
  { id: "chirik", mark: "\u05B4", name: "Chirik", sound: "ee" },
  { id: "cholam", mark: "\u05B9", name: "Cholam", sound: "oh", skip: "ו" },
  { id: "kubutz", mark: "\u05BB", name: "Kubutz", sound: "oo" },
  { id: "shuruk", mark: "\u05D5\u05BC", name: "Shuruk", sound: "oo", skip: "ו" }
];
let gridVowel = 0;
let gridMixed = false;
let gridOrder = {};
let gridRead = new Set();

function gridForYoung() { return state.ageGroup === "young"; }
function gridLetters(place, vowel) {
  const all = letterLevels.flatMap((level) => level.letters).filter((letter) => place.letters.includes(letter.ch[0]) && !(vowel.skip || "").includes(letter.ch[0]));
  // Keeps each letter beside its own partner, such as the one with a dot and the one without.
  all.sort((a, b) => place.letters.indexOf(a.ch[0]) - place.letters.indexOf(b.ch[0]));
  if (!gridMixed) return all;
  gridOrder[place.id] ||= shuffled(all.map((letter) => letter.ch));
  return all.sort((a, b) => gridOrder[place.id].indexOf(a.ch) - gridOrder[place.id].indexOf(b.ch));
}
function clearGrid() { gridRead = new Set(); gridOrder = {}; }

// A face from the side. The part that makes the sound is lit up.
function mouthPicture(place) {
  const lit = (id) => place === id ? "lit" : "";
  return `<svg class="mouth" viewBox="0 0 120 104" aria-hidden="true">
    <path class="face" d="M42 4Q28 8 27 24Q26 32 16 40Q13 44 20 46Q24 48 22 53L18 58Q24 62 18 68L22 72Q18 82 28 87Q40 92 56 90L60 102H112V4Z"/>
    <path class="inside" d="M25 60Q34 46 58 45Q84 45 88 66V102H76V84Q62 86 44 81Q30 76 25 66Z"/>
    <path class="throat ${lit("throat")}" d="M82 62Q90 70 88 102H76V80Q78 70 82 62Z"/>
    <path class="roof ${lit("palate")}" d="M38 51Q58 41 78 50" />
    <path class="tongue ${lit("tongue")}" d="M37 66Q42 57 58 58Q74 60 76 76Q74 84 60 82Q42 79 37 66Z"/>
    <g class="tooth ${lit("teeth")}"><path d="M28 54L35 50.500L35 60.500Q31 62 29 60Z"/><path d="M29 67L35 66L36 74Q31 74 29 71Z"/></g>
    <g class="lip ${lit("lips")}"><path d="M22 53Q13 52 14 58Q18 62 26 60Z"/><path d="M26 64Q14 63 14 69Q17 74 25 72Z"/></g>
  </svg>`;
}
// The mini level on the Aleph-Beis path. It is always open, because the teacher decides when to use it.
function gridMiniLevel() {
  if (!gridForYoung()) return "";
  const passed = state.gridsPassed.length;
  return `<div class="path-stop mini unlocked"><button class="path-node" data-action="open-grid" aria-label="Open the reading grid"><span lang="he">בָ</span></button><div class="path-stop-label"><em>MINI LEVEL</em><strong>Reading grid</strong><small>${passed ? `${passed} of ${gridVowelText.length} vowels passed` : "Read out loud with your teacher"}</small></div></div>`;
}
function renderGrid() {
  document.getElementById("app-view").className = "view-wrap grid-view";
  const vowels = inWording(gridVowelText);
  const vowel = vowels[gridVowel];
  let total = 0;
  const rows = mouthPlaces.map((place) => {
    const letters = gridLetters(place, vowel);
    total += letters.length;
    return `<section class="grid-row" aria-label="${place.name}"><div class="grid-place">${mouthPicture(place.id)}<div><strong>${place.name}</strong><small>${place.tip}</small></div></div>
      <div class="grid-boxes" lang="he" dir="rtl">${letters.map((letter) => `<button class="grid-box" data-read="${letter.ch}" aria-pressed="${gridRead.has(letter.ch)}">${letter.ch}${vowel.mark}</button>`).join("")}</div></section>`;
  }).join("");
  return `<div class="grid-top"><div><p class="eyebrow">${openUnit.title.toUpperCase()} · MINI LEVEL</p><h1>Reading grid</h1><p>Read each box out loud to your teacher, then tap it. It turns blue.</p></div><button class="check-button quiet" data-action="close-grid">Back to levels</button></div>
    <div class="vowel-row" role="group" aria-label="Choose the vowel">${vowels.map((item, i) => `<button class="vowel-chip" data-vowel="${i}" aria-pressed="${i === gridVowel}"><b lang="he">א${item.mark}</b><span>${item.name}</span>${state.gridsPassed.includes(item.id) ? `<em aria-label="passed">★</em>` : ""}</button>`).join("")}</div>
    <p class="vowel-now">Every box says <b>“${vowel.sound}”</b></p>
    <div class="reading-grid">${rows}</div>
    <div class="teacher-bar"><div class="teacher-count"><span id="grid-count" aria-live="polite"></span><div class="grid-progress"><i id="grid-progress"></i></div></div>
      <div class="teacher-buttons"><span>For the teacher</span><button class="teacher-button" data-action="grid-mix" aria-pressed="${gridMixed}">Mix letters</button><button class="teacher-button" data-action="grid-clear">Start over</button><button class="check-button" id="grid-pass" data-action="grid-pass" data-total="${total}">✓ Passed</button></div></div>`;
}
function countGrid() {
  const pass = document.getElementById("grid-pass");
  const total = Number(pass.dataset.total);
  document.getElementById("grid-count").textContent = gridRead.size === total ? "All read! Teacher, how did it sound?" : `${gridRead.size} of ${total} read`;
  document.getElementById("grid-progress").style.width = `${gridRead.size / total * 100}%`;
  pass.disabled = gridRead.size < total;
}
function handleGridClick(target) {
  const { action } = target.dataset;
  if (target.dataset.read) {
    // Tapping again turns the box back, in case it was a slip or needs another try.
    const read = !gridRead.has(target.dataset.read);
    if (read) gridRead.add(target.dataset.read); else gridRead.delete(target.dataset.read);
    target.setAttribute("aria-pressed", read);
    countGrid();
    return true;
  }
  const focus = target.dataset.vowel ? `[data-vowel="${target.dataset.vowel}"]` : `[data-action="${action}"]`;
  const redraw = () => { render(); document.querySelector(focus)?.focus({ preventScroll: true }); };
  if (target.dataset.vowel) { gridVowel = Number(target.dataset.vowel); clearGrid(); redraw(); return true; }
  if (action === "open-grid") { clearGrid(); activeView = "grid"; render(); window.scrollTo(0, 0); return true; }
  if (action === "close-grid") { activeView = "levels"; render(); window.scrollTo(0, 0); return true; }
  if (action === "grid-clear") { clearGrid(); redraw(); return true; }
  if (action === "grid-mix") { gridMixed = !gridMixed; clearGrid(); redraw(); return true; }
  if (action === "grid-pass") {
    const vowel = inWording(gridVowelText[gridVowel]);
    if (!state.gridsPassed.includes(vowel.id)) state.gridsPassed = [...state.gridsPassed, vowel.id];
    saveState();
    if (gridVowel < gridVowelText.length - 1) gridVowel += 1;
    clearGrid();
    render();
    window.scrollTo(0, 0);
    showToast(state.gridsPassed.length === gridVowelText.length ? "Wonderful! You passed every vowel!" : `${vowel.name} passed! Beautiful reading.`);
    return true;
  }
  return false;
}
