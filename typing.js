/* ---------- Typing: a course of its own on the Modern side ---------- */
// It teaches the Hebrew keyboard a few keys at a time, then words, sentences, stories (typing-stories.js) and speed tests that get harder, up to college words.
// Keys are read by their place on the keyboard, so it works even when the computer is set to English. On a phone the keys on the screen can be tapped.
const keyRows = [
  [["KeyQ", "/"], ["KeyW", "'"], ["KeyE", "ק"], ["KeyR", "ר"], ["KeyT", "א"], ["KeyY", "ט"], ["KeyU", "ו"], ["KeyI", "ן"], ["KeyO", "ם"], ["KeyP", "פ"]],
  [["KeyA", "ש"], ["KeyS", "ד"], ["KeyD", "ג"], ["KeyF", "כ"], ["KeyG", "ע"], ["KeyH", "י"], ["KeyJ", "ח"], ["KeyK", "ל"], ["KeyL", "ך"], ["Semicolon", "ף"], ["Quote", ","]],
  [["KeyZ", "ז"], ["KeyX", "ס"], ["KeyC", "ב"], ["KeyV", "ה"], ["KeyB", "נ"], ["KeyN", "מ"], ["KeyM", "צ"], ["Comma", "ת"], ["Period", "ץ"], ["Slash", "."]]
];
const codeToKey = Object.fromEntries([...keyRows.flat(), ["Space", " "]]);
const latinOf = Object.fromEntries(keyRows.flat().map(([code, key]) => [key, code.startsWith("Key") ? code[3] : { Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/" }[code]]));
// Fingers from the left hand's little finger (0) to its pointer (3), then the right hand's pointer (4) to its little finger (7). 8 is the thumb.
const fingerNames = ["left little finger", "left ring finger", "left middle finger", "left pointer finger", "right pointer finger", "right middle finger", "right ring finger", "right little finger", "thumb"];
const columnFinger = [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7];
const fingerOf = Object.fromEntries([...keyRows.flatMap((row) => row.map(([, key], i) => [key, columnFinger[i]])), [" ", 8]]);
const NEW_KEYS = [
  ["Home row", "כח"], ["Home row", "גל"], ["Home row", "דך"], ["Home row", "שף"], ["Home row", "עי"],
  ["Top row", "רו"], ["Top row", "קן"], ["Top row", "אט"], ["Top row", "םפ"],
  ["Bottom row", "הצ"], ["Bottom row", "נמ"], ["Bottom row", "בת"], ["Bottom row", "סץ"], ["Bottom row", "ז"], ["Marks", ".,"]
];
// 350 levels: 66 on the keys, ten stages of 28 that go from first words to college words, and four at the end.
// The letters of a stage: W words, S sentences, T a story, R review, V speed test. Each level has an id of its own, so progress stays when levels are added.
const KEY_LEVELS = 66;
const stageNames = ["First words", "Easy words", "Everyday words", "Growing words", "Strong words", "Longer words", "Harder words", "Advanced words", "Expert words", "College words"];
const stageOrder = "WWWSWTWWSWWTRWSVWWTSWRWWSTVR";
const collegeOrder = "WWTWSTWTWVTWRWSWTWTWRWTWSVTR";
const typingLevels = [];
{
  let known = "";
  NEW_KEYS.forEach(([stage, keys], i) => {
    known += keys;
    const names = [...keys].join(" "), last = i === NEW_KEYS.length - 1;
    const add = (id, title, more) => typingLevels.push({ id, part: stage, title, keys, known, goal: 80, stage: -1, ...more });
    add(`k${i}a`, `New keys: ${names}`, { kind: "keys" });
    add(`k${i}b`, `Practice: ${names}`, { kind: "letters", count: 14 });
    add(`k${i}c`, `Words: ${names}`, { kind: "letters", count: 20 });
    add(`k${i}d`, last ? "Keyboard check" : `Faster: ${names}`, { kind: "letters", count: last ? 34 : 26, keys: last ? ".," : "" });
    if (NEW_KEYS[i + 1]?.[0] !== stage && !last) [1, 2].forEach((n) => add(`r${i}${n}`, `${stage} review ${n}`, { kind: "letters", count: 26, keys: "" }));
  });
  const all = known;
  let story = 0, wordSet = 0, line = 0;
  stageNames.forEach((part, stage) => {
    const college = stage === 9, counts = {};
    [...(college ? collegeOrder : stageOrder)].forEach((letter) => {
      const n = (counts[letter] = (counts[letter] || 0) + 1);
      const level = { id: `s${stage}${letter}${n}`, part, stage, known: all, goal: 81 + stage };
      if (letter === "W") Object.assign(level, { kind: "words", set: college ? n - 1 : wordSet++, title: `Words ${n}` });
      else if (letter === "S") Object.assign(level, { kind: "sentences", set: line++, title: `Sentences ${n}` });
      else if (letter === "T") Object.assign(level, { kind: "story", story, title: typingStories[story++].title });
      else if (letter === "R") Object.assign(level, { kind: "review", title: `Review ${n}` });
      else Object.assign(level, { kind: "test", seconds: n === 1 ? 60 : 120, title: n === 1 ? "One-minute test" : "Two-minute test" });
      typingLevels.push(level);
    });
  });
  const end = { part: "The finish line", stage: 9, known: all, goal: 92 };
  typingLevels.push({ ...end, id: "e1", kind: "review", title: "Everything mixed" }, { ...end, id: "e2", kind: "test", seconds: 180, title: "Three-minute test" }, { ...end, id: "e3", kind: "test", seconds: 300, title: "Five-minute marathon" }, { ...end, id: "e4", kind: "story", story, title: typingStories[story].title });
}
const typingDone = (i) => state.typing[typingLevels[i]?.id]?.stars || 0;
const typingOpen = (i) => state.unlockAll || i <= (state.typingFrom || 0) || typingDone(i - 1) >= 2 || typingDone(i) > 0;
let typing = null; // the lesson being typed
// Version 1.24 had 62 levels, saved by their number. The levels on the keys keep their stars.
function moveOldTyping() {
  if (!Object.keys(state.typing).some((key) => /^\d+$/.test(key))) return;
  const old = [];
  NEW_KEYS.forEach(([stage], i) => { old.push(`k${i}a`, `k${i}b`); if (NEW_KEYS[i + 1]?.[0] !== stage && stage !== "Marks") old.push(`r${i}1`); });
  state.typing = Object.fromEntries(Object.entries(state.typing).map(([key, saved]) => [/^\d+$/.test(key) ? old[key] : key, saved]).filter(([key]) => key));
  saveState();
}

/* What to type. Every text is a list of words: { he, en } for a word with its meaning, and end: the English of the sentence that ends there. */
const finalsLast = (letters) => [...letters.filter((letter) => !finals.includes(letter)), ...letters.filter((letter) => finals.includes(letter))].join("");
const wordHint = (entry) => shortMeaning(entry).split(",")[0];
let wordLadder = null;
// The words of the first nine stages, from short and common to long and rare.
function typingWords() {
  if (!wordLadder) {
    const once = new Map();
    dictionary.forEach((entry) => { if (entry.g < 9 && /^[א-ת]{2,10}$/.test(entry.p) && !harsh.test(entry.m) && wordHint(entry).length <= 20 && !once.has(entry.p)) once.set(entry.p, entry); });
    const list = [...once.values()];
    wordLadder = list.map((entry, i) => [i / list.length + (entry.p.length - 4) * .07, entry]).sort((a, b) => a[0] - b[0]).map(([, entry]) => entry);
  }
  return wordLadder;
}
const WORD_SETS = 9 * 14;
const setOfWords = (set) => { const all = typingWords(), size = all.length / WORD_SETS; return all.slice(Math.floor(set * size), Math.floor((set + 1) * size)); };
const asTyped = (entry) => ({ he: entry.p, en: wordHint(entry) });
const allowedTyped = ({ he, en }) => allowedMeaning(en, he);
function stageWords(stage) {
  if (stage === 9) return collegeWords.map(([he, en]) => ({ he, en }));
  return Array.from({ length: 14 }, (_, n) => setOfWords(stage * 14 + n)).flat().filter((entry) => allowedMeaning(entry.m)).map(asTyped);
}
// The first time, a college level has its own 17 words. After that it brings others from the college part of the dictionary.
function collegeSet(level) {
  const own = collegeWords.slice(level.set * 17, level.set * 17 + 17).map(([he, en]) => ({ he, en }));
  if (!state.typing[level.id]) return own;
  return shuffled(dictionaryShare(COLLEGE).filter((entry) => /^[א-ת]{4,12}$/.test(entry.p) && wordHint(entry).length <= 24).map(asTyped)).slice(0, 30);
}
function typingText(level) {
  const plain = (words) => words.map((he) => ({ he }));
  if (level.kind === "keys") {
    const [a, b = a] = [...level.keys], old = [...level.known].filter((key) => !level.keys.includes(key) && !".,".includes(key));
    const groups = [a + a + a, b + b + b, a + b + a, b + a + b, a + a + b, b + b + a, a + b + b, b + a + a];
    const mixed = old.length ? Array.from({ length: 8 }, () => finalsLast(shuffled([a, b, ...shuffled(old).slice(0, 2)]).slice(0, 3))) : shuffled(groups);
    return plain([...groups, ...mixed]);
  }
  if (level.kind === "letters") {
    const marks = level.keys === ".,", needs = marks ? "" : level.keys, letters = [...level.known].filter((key) => !".,".includes(key));
    const fits = ({ p }) => p.length <= 6 && [...p].every((letter) => letters.includes(letter)) && (!needs || [...needs].some((key) => p.includes(key)));
    const words = shuffled(typingWords().filter((entry) => fits(entry) && allowedMeaning(entry.m))).slice(0, level.count).map(asTyped);
    while (words.length < level.count) words.push({ he: finalsLast(shuffled([...letters, ...needs, ...needs]).slice(0, 3)) }); // Early on there are not enough real words.
    return words.map((word, i) => ({ ...word, he: word.he + (marks && i % 3 === 2 ? (i % 2 ? "." : ",") : "") }));
  }
  if (level.kind === "words") {
    const words = level.stage === 9 ? collegeSet(level) : setOfWords(level.set).filter((entry) => allowedMeaning(entry.m)).map(asTyped);
    const allowed = shuffled(words.filter(allowedTyped));
    return allowed.length > 7 ? allowed.slice(0, 16 + level.stage) : shuffled(stageWords(level.stage).filter(allowedTyped)).slice(0, 16);
  }
  if (level.kind === "story") return typingStories[level.story].words.map(([he, en]) => ({ he, en }));
  if (level.kind === "sentences") {
    // The sentences of the Modern lessons, in order, shared out over the 48 sentence levels.
    const lines = linesOf(modernCourses.flatMap((course) => course.units)).map(([he, en]) => [everyday(he).replace(/[^א-ת ,.]/g, "").replace(/ +/g, " ").trim(), en]).filter(([he]) => he.split(" ").length >= 3);
    const size = lines.length / 48, mine = lines.slice(Math.floor(level.set * size), Math.floor((level.set + 1) * size)).filter(([, en]) => allowedMeaning(en));
    return shuffled(mine).slice(0, 6).flatMap(([he, en]) => { const words = (/[.]$/.test(he) ? he : `${he}.`).split(" "); return words.map((word, i) => (i < words.length - 1 ? { he: word } : { he: word, end: en })); });
  }
  const words = shuffled(stageWords(level.stage).filter(allowedTyped));
  if (level.kind === "review") return (level.id === "e1" ? shuffled([2, 4, 6, 8, 9].flatMap((stage) => shuffled(stageWords(stage).filter(allowedTyped)).slice(0, 8))) : words).slice(0, 40);
  const text = []; // a test: more words than anybody can type in the time
  while (text.length < level.seconds * 2) text.push(...shuffled(words).map(({ he }) => ({ he })));
  return text;
}
function startTyping(i, placement = false) {
  if (!dictionary) { loadDictionary(() => startTyping(i, placement)); return; }
  const words = typingText(typingLevels[i]);
  typing = { i, placement, level: typingLevels[i], words, text: words.map(({ he }) => he).join(" "), at: 0, slips: {}, slipped: false, wrong: "", started: 0, ended: 0, right: 0 };
  setActiveView("typing");
  window.scrollTo(0, 0);
}
function typingStats() {
  const minutes = Math.max(1, (typing.ended || Date.now()) - (typing.started || Date.now())) / 60000;
  const wpm = typing.started ? Math.round(typing.at / 5 / Math.max(minutes, .05)) : 0;
  return { wpm, accuracy: typing.at ? Math.round((typing.right / typing.at) * 100) : 100 };
}
function pressKey(key) {
  if (!typing || typing.ended) return;
  const next = typing.text[typing.at];
  if (!typing.started) { typing.started = Date.now(); typing.clock = setInterval(typingClock, 500); }
  if (key === next) {
    if (!typing.slipped) typing.right += 1;
    typing.at += 1;
    typing.slipped = false;
    typing.wrong = "";
    if (typing.at >= typing.text.length) finishTyping();
  } else {
    if (!typing.slipped) typing.slips[next] = (typing.slips[next] || 0) + 1;
    typing.slipped = true;
    typing.wrong = key;
  }
  drawTyping();
}
function typingClock() {
  if (!typing || activeView !== "typing") { clearInterval(typing?.clock); return; }
  if (typing.level.seconds && Date.now() - typing.started >= typing.level.seconds * 1000) { finishTyping(); drawTyping(); return; }
  const line = document.getElementById("typing-stats");
  if (line) line.innerHTML = statsLine();
}
// The higher the stage, the more has to be right to pass, and the faster it has to be for four and five stars.
const speedGoal = (level) => ({ four: level.stage < 0 ? 8 : 10 + 2 * level.stage, five: level.stage < 0 ? 12 : 14 + 3 * level.stage });
function starsFor({ wpm, accuracy }, level) {
  const { four, five } = speedGoal(level);
  if (accuracy < level.goal) return 1;
  if (accuracy < Math.min(96, level.goal + 6)) return 2;
  return accuracy >= 95 && wpm >= five ? 5 : wpm >= four ? 4 : 3;
}
function finishTyping() {
  clearInterval(typing.clock);
  typing.ended = Date.now();
  const stats = typingStats(), stars = starsFor(stats, typing.level), before = state.typing[typing.level.id];
  typing.stars = stars;
  if (stars >= 2 && !(before?.stars >= 2)) earnXp(BONUS_COINS);
  if (typing.placement && stars >= 2) state.typingFrom = KEY_LEVELS; // They know the keys: start with words.
  state.typing = { ...state.typing, [typing.level.id]: { stars: Math.max(stars, before?.stars || 0), wpm: Math.max(stats.wpm, before?.wpm || 0), accuracy: Math.max(stats.accuracy, before?.accuracy || 0) } };
  recordLessonDay();
  saveState();
}

/* Drawing */
const starRow = (n) => `<span class="stars" role="img" aria-label="${n} of 5 stars">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>`;
function statsLine() {
  const { wpm, accuracy } = typingStats();
  const left = typing.level.seconds ? Math.max(0, Math.ceil(typing.level.seconds - (typing.started ? (Date.now() - typing.started) / 1000 : 0))) : null;
  return `<span><b>${wpm}</b> words a minute</span><span><b>${accuracy}%</b> right</span>${left === null ? `<span><b>${Math.round((typing.at / typing.text.length) * 100)}%</b> done</span>` : `<span><b>${left}</b> seconds left</span>`}`;
}
function handsPicture(finger) {
  const tall = [34, 46, 52, 47], all = [...tall, ...tall.slice().reverse()];
  const hand = (from) => [0, 1, 2, 3].map((n) => { const i = from + n, x = (from ? 158 : 12) + n * 23; return `<rect x="${x}" y="${62 - all[i]}" width="18" height="${all[i] + 14}" rx="9" class="finger f${i} ${finger === i ? "on" : ""}"/>`; }).join("");
  return `<svg class="hands" viewBox="0 0 262 122" aria-hidden="true"><path d="M12 66h87v26a24 24 0 0 1-24 24H36a24 24 0 0 1-24-24z" class="palm"/><path d="M158 66h87v26a24 24 0 0 1-24 24h-39a24 24 0 0 1-24-24z" class="palm"/><rect x="92" y="74" width="34" height="17" rx="8" transform="rotate(24 92 74)" class="finger f8 ${finger === 8 ? "on" : ""}"/><rect x="131" y="88" width="34" height="17" rx="8" transform="rotate(-24 165 88)" class="finger f8 ${finger === 8 ? "on" : ""}"/>${hand(0)}${hand(4)}</svg>`;
}
// On a phone: the letters in their places, like the keyboard of the phone itself, and the signs beside the space bar. The keys are wider that way.
function phoneKeyboard(next) {
  const learned = typing.level.known;
  const button = (key, kind = "") => `<button class="key ${kind} ${key === next ? "next" : ""} ${key === typing.wrong ? "wrong" : ""} ${key === " " || learned.includes(key) ? "" : "later"}" data-key="${escapeText(key)}" tabindex="-1" aria-label="${key === " " ? "space" : escapeText(key)}">${key === " " ? "space" : `<b>${escapeText(key)}</b>`}</button>`;
  const signs = keyRows.flat().map(([, key]) => key).filter((key) => !/[א-ת]/.test(key) && typing.text.includes(key));
  return `<div class="keyboard phone" dir="ltr">${keyRows.map((row) => `<div class="key-row">${row.filter(([, key]) => /[א-ת]/.test(key)).map(([, key]) => button(key)).join("")}</div>`).join("")}<div class="key-row">${button(" ", "space")}${signs.map((key) => button(key, "sign")).join("")}</div></div>`;
}
function keyboardPicture(next) {
  if (onPhone()) return phoneKeyboard(next);
  const learned = typing.level.known;
  return `<div class="keyboard" dir="ltr">${keyRows.map((row, r) => `<div class="key-row r${r}">${row.map(([code, key]) => `<button class="key f${fingerOf[key]} ${key === next ? "next" : ""} ${key === typing.wrong ? "wrong" : ""} ${learned.includes(key) ? "" : "later"} ${code === "KeyF" || code === "KeyJ" ? "bump" : ""}" data-key="${escapeText(key)}" tabindex="-1" aria-label="${escapeText(key)}"><b>${escapeText(key)}</b><small>${latinOf[key]}</small></button>`).join("")}</div>`).join("")}<div class="key-row"><button class="key space f8 ${next === " " ? "next" : ""} ${typing.wrong === " " ? "wrong" : ""}" data-key=" " tabindex="-1" aria-label="space">space</button></div></div>`;
}
// The words around the one being typed, so that long texts stay in view. Each word has its meaning under it, and a sentence has its English under the line.
function typingLines() {
  let place = 0;
  const hints = state.typingHints !== false, spaceful = typing.words.length;
  const marked = typing.words.map(({ he, en, end }, w) => {
    const from = place;
    place += he.length + 1;
    const letter = (char, at) => `<span class="${at < typing.at ? "past" : at === typing.at ? `here ${typing.slipped ? "slip" : ""}` : ""}">${char === " " ? "&nbsp;" : escapeText(char)}</span>`;
    return { to: place, end, html: `<span class="typed-word"><span class="letters">${[...he].map((char, i) => letter(char, from + i)).join("")}${w < spaceful - 1 ? letter(" ", from + he.length) : ""}</span>${en && hints ? `<em lang="en" dir="ltr">${escapeText(en)}</em>` : ""}</span>` };
  });
  const now = Math.max(0, marked.findIndex(({ to }) => typing.at < to));
  if (typing.level.kind === "sentences") {
    const lines = [[]];
    marked.forEach((word) => { lines[lines.length - 1].push(word); if (word.end) lines.push([]); });
    const at = lines.findIndex((line) => line.includes(marked[now]));
    return lines.slice(at, at + 3).filter((line) => line.length).map((line) => `<div class="typed-line">${line.map(({ html }) => html).join("")}${hints ? `<em lang="en" dir="ltr">${escapeText(line[line.length - 1].end)}</em>` : ""}</div>`).join("");
  }
  const small = window.innerWidth < 640, step = small ? 5 : 8, start = Math.max(0, Math.floor(now / step) * step - (small ? 0 : step));
  return marked.slice(start, start + (small ? 10 : 24)).map(({ html }) => html).join("");
}
const levelMark = { keys: "⌨️", letters: "✋", words: "🔤", sentences: "💬", story: "📖", review: "🔁", test: "⏱️" };
function goalLine(level) { return `Pass: ${level.goal}% right. Five stars: 95% at ${speedGoal(level).five} words a minute.`; }
function typingBody() {
  const { level } = typing;
  if (typing.ended) {
    const { wpm, accuracy } = typingStats(), hard = Object.entries(typing.slips).sort((a, b) => b[1] - a[1]).slice(0, 4), passed = typing.stars >= 2;
    const next = typing.placement && passed ? KEY_LEVELS : typing.i + 1;
    return `<div class="simple-card typing-done">${ayilHead(passed ? "cheering complete-ayil" : "")}<h1>${passed ? (typing.i === typingLevels.length - 1 ? "You finished all 350!" : "Well typed!") : "Keep at it!"}</h1>${starRow(typing.stars)}<div class="typing-stats"><span><b>${wpm}</b> words a minute</span><span><b>${accuracy}%</b> right</span></div>${typing.placement && passed ? "<p>You know the keyboard. The word levels are open.</p>" : ""}${hard.length ? `<p>Practice these: ${hard.map(([key]) => `<b class="hard-key" lang="he">${key === " " ? "space" : escapeText(key)}</b>`).join(" ")}</p>` : "<p>Not one slip!</p>"}${passed ? "" : `<p>Get ${level.goal}% right to pass. Slow and correct comes first.</p>`}
      ${level.kind === "story" ? `<div class="story-english"><strong>The story in English</strong><p>${typingStories[level.story].english}</p></div>` : ""}
      <div class="typing-buttons">${passed && next < typingLevels.length ? `<button class="check-button" data-typing="${next}">Next level</button>` : ""}<button class="check-button ${passed ? "quiet" : ""}" data-typing="${typing.placement ? "test" : typing.i}">Try again</button><button class="check-button quiet" data-typing="list">All levels</button></div></div>`;
  }
  const next = typing.text[typing.at], finger = fingerOf[next], hinted = typing.words.some(({ en, end }) => en || end);
  return `<div class="typing-top"><div id="typing-stats" class="typing-stats">${statsLine()}</div>${hinted ? `<button class="teacher-button" data-typing="hints" aria-pressed="${state.typingHints !== false}">English ${state.typingHints !== false ? "on" : "off"}</button>` : ""}</div><div class="typing-text ${hinted && state.typingHints !== false ? "hinted" : ""}" lang="he" dir="rtl" aria-label="Type this">${typingLines()}</div>
    <p class="typing-hint" aria-live="off">${onPhone() ? `Tap ${next === " " ? "<b>space</b>" : `<b lang="he">${escapeText(next)}</b>`}` : next === " " ? "Press the <b>space bar</b> with your thumb" : `<b lang="he">${escapeText(next)}</b> with your <b>${fingerNames[finger]}</b>`}</p>${keyboardPicture(next)}${onPhone() ? "" : handsPicture(finger)}`;
}
function drawTyping() { const body = document.getElementById("typing-body"); if (body) body.innerHTML = typingBody(); showXp(); }
function renderTyping() {
  document.getElementById("app-view").className = "view-wrap typing-view";
  if (!dictionary) { loadDictionary(render); return `<div class="simple-card"><p>Opening the typing course…</p></div>`; }
  if (typing) return `<div class="lesson-top"><button class="close-lesson" data-typing="list" aria-label="Back to all levels">×</button><div><h1 class="typing-title">${typing.placement ? "Keyboard check" : `Level ${typing.i + 1}: ${typing.level.title}`}</h1><p class="typing-goal">${goalLine(typing.level)}</p></div></div><div id="typing-body">${typingBody()}</div>`;
  const saved = Object.values(state.typing), best = Math.max(0, ...saved.map((item) => item.wpm)), stars = saved.reduce((sum, item) => sum + item.stars, 0);
  const now = typingLevels.findIndex((_, i) => i >= (state.typingFrom || 0) && typingDone(i) < 2);
  const parts = [...new Set(typingLevels.map((level) => level.part))];
  return `<div class="grid-top"><div><p class="eyebrow">TYPING · ${typingLevels.length} LEVELS</p><h1>Type in Hebrew</h1><p>From your first two keys to college words and stories. ${onPhone() ? "Tap the letters on the screen." : `Rest your pointer fingers on <b lang="he">כ</b> and <b lang="he">ח</b>, the keys with the little bumps (F and J), and try not to look down.`}</p></div></div>
    <div class="typing-summary"><span><b>${stars}</b> stars</span><span><b>${best}</b> best words a minute</span><span><b>${typingLevels.filter((_, i) => typingDone(i) >= 2).length}</b> of ${typingLevels.length} levels</span></div>
    <div class="typing-buttons start">${now >= 0 ? `<button class="check-button" data-typing="${now}">${now || stars ? "Keep going" : "Start"}: level ${now + 1}</button>` : ""}${now >= 0 && now < KEY_LEVELS ? `<button class="check-button quiet" data-typing="test">I already type in Hebrew: test me</button>` : ""}</div>
    ${parts.map((part) => {
      const levels = typingLevels.map((level, i) => [level, i]).filter(([level]) => level.part === part), done = levels.filter(([, i]) => typingDone(i) >= 2).length;
      return `<details class="typing-part" ${levels.some(([, i]) => i === now) ? "open" : ""}><summary><strong>${part}</strong><span>Levels ${levels[0][1] + 1} to ${levels[levels.length - 1][1] + 1}</span><b>${done === levels.length ? "★ Done" : `${done} of ${levels.length}`}</b></summary><div class="typing-levels">${levels.map(([level, i]) => `<button class="typing-level ${level.kind} ${typingDone(i) >= 2 ? "done" : ""} ${i === now ? "now" : ""}" ${typingOpen(i) ? `data-typing="${i}"` : "disabled"}><small>${levelMark[level.kind]} ${i + 1}</small><strong>${level.title}</strong>${typingOpen(i) ? starRow(typingDone(i)) : `<span aria-label="locked">🔒</span>`}</button>`).join("")}</div></details>`;
    }).join("")}`;
}
function handleTypingClick(target) {
  if (target.dataset.key !== undefined) { pressKey(target.dataset.key); return true; }
  const go = target.dataset.typing;
  if (go === undefined) return false;
  clearInterval(typing?.clock);
  if (go === "hints") {
    state.typingHints = state.typingHints === false;
    saveState();
    typing.clock = typing.started && !typing.ended ? setInterval(typingClock, 500) : 0;
    drawTyping();
    return true;
  }
  if (go === "list") { typing = null; render(); window.scrollTo(0, 0); }
  else if (go === "test") startTyping(KEY_LEVELS - 1, true);
  else startTyping(Number(go));
  return true;
}
document.addEventListener("keydown", (event) => {
  if (activeView !== "typing" || activeCourse || !typing || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  if (typing.ended) { if (event.key === "Enter" && !event.target.closest("button")) { event.preventDefault(); if (typing.placement) startTyping(typing.stars >= 2 ? KEY_LEVELS : KEY_LEVELS - 1, typing.stars < 2); else startTyping(typing.stars >= 2 && typing.i + 1 < typingLevels.length ? typing.i + 1 : typing.i); } return; }
  const key = codeToKey[event.code] ?? (/^[א-ת.,/ ']$/.test(event.key) ? event.key : undefined);
  if (key === undefined) return;
  event.preventDefault();
  if (!event.repeat) pressKey(key);
});
