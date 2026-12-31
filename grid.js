// Two grids to read aloud with a teacher. The Reading grid keeps the vowel and changes the letter. The Nikud grid keeps the letter
// and changes the vowel. In the Reading grid, every box has a different letter with the same vowel, or, with “Mix nekudos” on, with any
// of the vowels that are picked.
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
let gridKind = "letters";
let gridChoice = 0; // which vowel (Reading grid) or which part of the mouth (Nikud grid)
let gridTwo = false; // the Nikud grid can mix the letters of two parts of the mouth
let gridSecond = null; // the second part, when two are picked
let gridMix = null; // the vowels that are mixed in the Reading grid, or null when it shows one vowel
let gridOrder = []; // the boxes in shuffled order, or empty when they are in rows
let gridRead = new Set();

function lettersFrom(place) {
  const all = letterLevels.flatMap((level) => level.letters).filter((letter) => place.letters.includes(letter.ch[0]));
  // Keeps each letter beside its own partner, such as the one with a dot and the one without.
  return all.sort((a, b) => place.letters.indexOf(a.ch[0]) - place.letters.indexOf(b.ch[0]));
}
function boxText(letter, vowel) { return (vowel.skip || "").includes(letter.ch[0]) ? "" : letter.ch + vowel.mark; }
const gridKinds = {
  letters: {
    title: () => "Reading grid", saved: "gridsPassed", icon: "בָ", about: "Same vowel, different letters",
    choices: () => inWording(gridVowelText).map((vowel) => ({ id: vowel.id, name: vowel.name, passed: `${vowel.name} passed!`, face: `<b lang="he">א${vowel.mark}</b>` })),
    mix: true,
    now: (choice) => !gridMix ? `Every box says <b>“${inWording(gridVowelText)[choice].sound}”</b>` : gridMix.length === 1 ? inWording("<b>Tap more {nikud|nekudos}</b> to mix them in") : `<b>Challenge!</b> ${gridMix.length} ${inWording("{nikud signs|nekudos}")} are mixed up`,
    rows: (choice) => mouthPlaces.map((place) => ({ label: place.name, side: `${mouthPicture(place.id)}<div><strong>${place.name}</strong><small>${place.tip}</small></div>`, boxes: lettersFrom(place).map((letter) => boxText(letter, gridVowelText[choice])) }))
  },
  vowels: {
    title: () => inWording("{Nikud|Nekudos} grid"), saved: "nikudPassed", icon: "בֶ", about: "Same letter, different vowels",
    choices: () => mouthPlaces.map((place) => ({ id: place.id, name: place.id === "palate" ? "Roof" : place.name, passed: `${place.name} letters passed!`, face: mouthPicture(place.id) })),
    two: true,
    now: () => gridTwo && gridSecond === null ? "<b>Pick one more</b> part of the mouth" : gridOrder.length ? "<b>Watch the vowels!</b> They are all mixed up" : "Same letter in each row, <b>different vowels</b>",
    head: () => inWording(gridVowelText).map((vowel) => `<span>${vowel.name}<b>${vowel.sound}</b></span>`).join(""),
    rows: () => gridPicked().flatMap((choice) => lettersFrom(mouthPlaces[choice])).map((letter) => ({ label: letter.name, side: `<b class="row-letter" lang="he">${letter.ch}</b><div><strong>${letter.name}</strong></div>`, boxes: gridVowelText.map((vowel) => boxText(letter, vowel)) }))
  }
};
// The parts picked now, in the order they are shown.
function gridPicked() { return gridMix ? gridMix : gridSecond === null ? [gridChoice] : [gridChoice, gridSecond].sort((a, b) => a - b); }
function gridBoxes() { return gridMix ? gridOrder : gridKinds[gridKind].rows(gridChoice).flatMap((row) => row.boxes).filter(Boolean); }
function clearGrid() { gridRead = new Set(); }
// Every letter once, each with one of the picked vowels. The vowels come up about the same number of times.
function dealMix() {
  let deck = [];
  gridOrder = shuffled(mouthPlaces.flatMap(lettersFrom)).map((letter) => {
    const fits = (i) => boxText(letter, gridVowelText[i]);
    if (!deck.some(fits)) deck = [...deck, ...shuffled(gridMix)];
    const at = deck.findIndex(fits);
    return at < 0 ? "" : boxText(letter, gridVowelText[deck.splice(at, 1)[0]]);
  }).filter(Boolean);
  clearGrid();
}
// A new order every time: no box stays where it was.
function shuffleGrid() {
  if (gridMix) { dealMix(); return; }
  const now = [...document.querySelectorAll(".grid-box")].map((box) => box.dataset.read);
  const deck = shuffled(now);
  for (let i = 0; i < deck.length; i += 1) {
    if (deck[i] !== now[i]) continue;
    const j = deck.findIndex((text, k) => k !== i && text !== now[i] && deck[i] !== now[k]);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  gridOrder = deck;
}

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
// The sub-levels on the Learn page path: the Reading grid after Aleph-Beis, the Nikud grid after Nikud. Always open, for every age.
function gridSubLevel(kind) {
  const grid = gridKinds[kind];
  const passed = state[grid.saved].length;
  return `<div class="path-stop mini unlocked"><button class="path-node" data-action="open-grid" data-grid="${kind}" aria-label="Open the ${grid.title()}"><span lang="he">${grid.icon}</span></button><div class="path-stop-label"><em>SUB-LEVEL</em><strong>${grid.title()}</strong><small>${passed ? `${passed} of ${grid.choices().length} passed` : "Read out loud with your teacher"}</small></div>${kind === "vowels" ? sillyAt(3, 4) : ""}</div>`;
}
function renderGrid() {
  document.getElementById("app-view").className = `view-wrap grid-view ${gridKind}-grid`;
  const grid = gridKinds[gridKind];
  const box = (text) => text ? `<button class="grid-box" data-read="${text}" aria-pressed="${gridRead.has(text)}">${text}</button>` : `<span class="grid-gap"></span>`;
  const body = gridOrder.length
    ? `<div class="mixed-grid" lang="he" dir="rtl">${gridOrder.map(box).join("")}</div>`
    : `<div class="reading-grid">${grid.head ? `<div class="grid-head" aria-hidden="true"><i></i><div dir="rtl">${grid.head()}</div></div>` : ""}${grid.rows(gridChoice).map((row) => `<section class="grid-row" aria-label="${row.label}"><div class="grid-place">${row.side}</div><div class="grid-boxes" lang="he" dir="rtl">${row.boxes.map(box).join("")}</div></section>`).join("")}</div>`;
  return `<div class="grid-top"><div><p class="eyebrow">WITH YOUR TEACHER</p><h1>${grid.title()}</h1><p>Read each box out loud to your teacher, then tap it. It turns blue.</p></div><button class="check-button quiet" data-action="close-grid">Back to learning</button></div>
    <div class="vowel-row" role="group" aria-label="Choose a grid">${grid.choices().map((item, i) => `<button class="vowel-chip" data-choice="${i}" aria-pressed="${gridPicked().includes(i)}">${item.face}<span>${item.name}</span>${state[grid.saved].includes(item.id) ? `<em aria-label="passed">★</em>` : ""}</button>`).join("")}${grid.two ? `<button class="teacher-button two-parts" data-action="grid-two" aria-pressed="${gridTwo}">Two parts at once</button>` : ""}${grid.mix ? `<div class="mix-buttons"><button class="teacher-button" data-action="grid-many" aria-pressed="${Boolean(gridMix)}">${inWording("Mix {nikud|nekudos}")}</button>${gridMix ? `<button class="teacher-button" data-action="grid-all" aria-pressed="${gridMix.length === gridVowelText.length}">Pick all ${gridVowelText.length}</button>` : ""}</div>` : ""}</div>
    <div class="grid-tools"><p class="vowel-now">${grid.now(gridChoice)}</p>${gridOrder.length && !gridMix ? `<button class="teacher-button" data-action="grid-sort">Back to rows</button>` : ""}<button class="check-button shuffle-button" data-action="grid-mix"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.700 0 2.900-1.200 3.900-2.800M13.500 9.700C14.500 8.200 15.700 7 17.500 7H21M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>Shuffle</button></div>
    ${body}
    <div class="teacher-bar"><div class="teacher-count"><span id="grid-count" aria-live="polite"></span><div class="grid-progress"><i id="grid-progress"></i></div></div>
      <div class="teacher-buttons"><span>For the teacher</span><button class="teacher-button" data-action="grid-clear">Start over</button><button class="check-button" id="grid-pass" data-action="grid-pass" data-total="${gridBoxes().length}">✓ Passed</button></div></div>`;
}
function countGrid() {
  const pass = document.getElementById("grid-pass");
  const total = Number(pass.dataset.total);
  document.getElementById("grid-count").textContent = gridRead.size === total ? "All read! Teacher, how did it sound?" : `${gridRead.size} of ${total} read`;
  document.getElementById("grid-progress").style.width = `${gridRead.size / total * 100}%`;
  pass.disabled = gridRead.size < total;
}
// A shuffled grid stays shuffled when the vowel or the letters change.
function chooseGrid(choice, second = null) {
  gridChoice = choice;
  gridSecond = second;
  clearGrid();
  if (gridOrder.length) gridOrder = shuffled(gridBoxes());
}
// With "Two parts at once" on, a tap adds a part or takes it away. A third part takes the place of the one picked first.
function pickPart(choice) {
  if (gridMix) {
    // Any number can be mixed. The last one that is picked stays.
    if (!gridMix.includes(choice)) gridMix = [...gridMix, choice].sort((a, b) => a - b);
    else if (gridMix.length > 1) gridMix = gridMix.filter((i) => i !== choice);
    dealMix();
  } else if (!gridTwo) chooseGrid(choice);
  else if (gridSecond === null) { if (choice !== gridChoice) chooseGrid(gridChoice, choice); }
  else if (choice === gridChoice) chooseGrid(gridSecond);
  else if (choice === gridSecond) chooseGrid(gridChoice);
  else chooseGrid(gridSecond, choice);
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
  const redraw = (focus) => { render(); document.querySelector(focus)?.focus({ preventScroll: true }); };
  if (target.dataset.choice) { pickPart(Number(target.dataset.choice)); redraw(`[data-choice="${target.dataset.choice}"]`); return true; }
  if (action === "open-grid") {
    gridKind = target.dataset.grid;
    // Opens at the first part that is not passed yet.
    const next = gridKinds[gridKind].choices().findIndex((item) => !state[gridKinds[gridKind].saved].includes(item.id));
    gridOrder = [];
    gridTwo = false;
    gridMix = null;
    chooseGrid(Math.max(0, next));
    activeView = "grid";
    render();
    window.scrollTo(0, 0);
    return true;
  }
  if (action === "close-grid") { setActiveView("home"); window.scrollTo(0, 0); return true; }
  if (action === "grid-two") {
    gridTwo = !gridTwo;
    if (gridSecond !== null) chooseGrid(gridChoice);
    redraw("[data-action=grid-two]");
    return true;
  }
  if (action === "grid-many") {
    if (gridMix) { [gridChoice] = gridMix; gridMix = null; gridOrder = []; clearGrid(); } else { gridMix = [gridChoice]; dealMix(); }
    redraw("[data-action=grid-many]");
    return true;
  }
  if (action === "grid-all") { gridMix = gridVowelText.map((_, i) => i); dealMix(); redraw("[data-action=grid-all]"); return true; }
  if (action === "grid-clear") { clearGrid(); redraw("[data-action=grid-clear]"); return true; }
  if (action === "grid-mix") { shuffleGrid(); clearGrid(); redraw("[data-action=grid-mix]"); return true; }
  if (action === "grid-sort") { gridOrder = []; clearGrid(); redraw("[data-action=grid-mix]"); return true; }
  if (action === "grid-pass" && gridMix) {
    // A mix has only some of the letters with each vowel, so it does not give the vowels their stars. A new mix is dealt.
    dealMix();
    render();
    window.scrollTo(0, 0);
    showToast("Challenge passed! Beautiful reading. Here is a new mix.");
    return true;
  }
  if (action === "grid-pass") {
    const grid = gridKinds[gridKind];
    const choices = grid.choices();
    const now = gridPicked().map((i) => choices[i]);
    state[grid.saved] = [...new Set([...state[grid.saved], ...now.map((item) => item.id)])];
    saveState();
    // After two parts, the same two stay picked, ready for another round or a new pair.
    if (now.length === 2) chooseGrid(gridChoice, gridSecond); else chooseGrid(Math.min(gridChoice + 1, choices.length - 1));
    render();
    window.scrollTo(0, 0);
    showToast(state[grid.saved].length === choices.length ? `Wonderful! You finished the whole ${grid.title()}!` : `${now.length === 2 ? `${now[0].name} and ${now[1].name} letters passed!` : now[0].passed} Beautiful reading.`);
    return true;
  }
  return false;
}
