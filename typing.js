/* ---------- Typing: a course of its own on the Modern side ---------- */
// It teaches the Hebrew keyboard a few keys at a time: home row, top row, bottom row, then words and sentences by grade, and speed tests.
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
const typingLevels = [];
{
  let known = "";
  NEW_KEYS.forEach(([stage, keys], i) => {
    known += keys;
    const names = [...keys].join(" ");
    typingLevels.push({ stage, title: `New keys: ${names}`, kind: "keys", keys, known }, { stage, title: `Practice: ${names}`, kind: "words", keys, known });
    if (NEW_KEYS[i + 1]?.[0] !== stage && stage !== "Marks") typingLevels.push({ stage, title: `${stage} review`, kind: "words", keys: "", known, long: true });
  });
  const all = known;
  modernGradeIds.forEach((_, i) => typingLevels.push({ stage: "Words by lesson", title: gradeTitle(i), kind: "grade", grade: i, known: all }));
  modernGradeIds.forEach((_, i) => typingLevels.push({ stage: "Sentences by lesson", title: gradeTitle(i), kind: "sentences", grade: i, known: all }));
  [["One minute", 60], ["Two minutes", 120], ["Three minutes", 180]].forEach(([title, seconds]) => typingLevels.push({ stage: "Speed tests", title, kind: "test", seconds, known: all }));
}
const typingDone = (i) => state.typing[i]?.stars || 0;
const typingOpen = (i) => state.unlockAll || i === 0 || typingDone(i - 1) >= 2;
let typing = null; // the lesson being typed

/* What to type */
const finalsLast = (letters) => [...letters.filter((letter) => !finals.includes(letter)), ...letters.filter((letter) => finals.includes(letter))].join("");
function typeableWords(known, needs, count) {
  const fits = (word) => word.length >= 2 && word.length <= 7 && [...word].every((letter) => known.includes(letter)) && (!needs || [...needs].some((key) => word.includes(key)));
  const list = [...new Set(dictionary.filter((entry) => entry.g < 9 && !harsh.test(entry.m) && fits(entry.p) && allowedMeaning(entry.m)).map((entry) => entry.p))];
  return shuffled(list).slice(0, count);
}
function typingText(level) {
  if (level.kind === "keys") {
    const [a, b = a] = [...level.keys], old = [...level.known].filter((key) => !level.keys.includes(key) && !".,".includes(key));
    const groups = [a + a + a, b + b + b, a + b + a, b + a + b, a + a + b, b + b + a, a + b + b, b + a + a];
    const mixed = old.length ? Array.from({ length: 8 }, () => finalsLast(shuffled([a, b, ...shuffled(old).slice(0, 2)]).slice(0, 3))) : shuffled(groups);
    return [...groups, ...mixed].join(" ");
  }
  if (level.kind === "words") {
    const marks = level.keys === ".,";
    const words = typeableWords(level.known, marks ? "" : level.keys, level.long ? 24 : 18);
    const letters = [...level.known].filter((key) => !".,".includes(key));
    while (words.length < 14) words.push(finalsLast(shuffled([...letters, ...level.keys, ...level.keys]).slice(0, 3))); // Early on there are not enough real words.
    return words.map((word, i) => word + (marks && i % 3 === 2 ? (i % 2 ? "." : ",") : "")).join(" ");
  }
  if (level.kind === "grade") return shuffled([...new Set([...modernCourses[level.grade].units.flatMap((unit) => unit.words.map(([word]) => everyday(word))), ...shuffled(dictionaryShare(level.grade)).slice(0, 10).filter((entry) => allowedMeaning(entry.m)).map((entry) => entry.p)])].filter((word) => /^[א-ת ]+$/.test(word))).slice(0, 22).join(" ");
  if (level.kind === "sentences") return shuffled(linesOf(modernCourses[level.grade].units).map(([he]) => everyday(he).replace(/[^א-ת ,.]/g, "").trim())).filter((line) => line.length > 6).slice(0, 6).map((line) => (/[.]$/.test(line) ? line : `${line}.`)).join(" ");
  return typeableWords(level.known, "", 160).join(" ");
}
function startTyping(i) {
  if (!dictionary) { loadDictionary(() => startTyping(i)); return; }
  typing = { i, level: typingLevels[i], text: typingText(typingLevels[i]), at: 0, slips: {}, slipped: false, wrong: "", started: 0, ended: 0, right: 0 };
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
function starsFor({ wpm, accuracy }) { return accuracy < 80 ? 1 : accuracy < 90 ? 2 : accuracy < 95 || wpm < 8 ? 3 : wpm < 15 ? 4 : 5; }
function finishTyping() {
  clearInterval(typing.clock);
  typing.ended = Date.now();
  const stats = typingStats(), stars = starsFor(stats), before = state.typing[typing.i];
  typing.stars = stars;
  if (stars >= 2 && !(before?.stars >= 2)) earnXp(BONUS_COINS);
  state.typing = { ...state.typing, [typing.i]: { stars: Math.max(stars, before?.stars || 0), wpm: Math.max(stats.wpm, before?.wpm || 0), accuracy: Math.max(stats.accuracy, before?.accuracy || 0) } };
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
function keyboardPicture(next) {
  const learned = typing.level.known;
  return `<div class="keyboard" dir="ltr">${keyRows.map((row, r) => `<div class="key-row r${r}">${row.map(([code, key]) => `<button class="key f${fingerOf[key]} ${key === next ? "next" : ""} ${key === typing.wrong ? "wrong" : ""} ${learned.includes(key) ? "" : "later"} ${code === "KeyF" || code === "KeyJ" ? "bump" : ""}" data-key="${escapeText(key)}" tabindex="-1" aria-label="${escapeText(key)}"><b>${escapeText(key)}</b><small>${latinOf[key]}</small></button>`).join("")}</div>`).join("")}<div class="key-row"><button class="key space f8 ${next === " " ? "next" : ""} ${typing.wrong === " " ? "wrong" : ""}" data-key=" " tabindex="-1" aria-label="space">space</button></div></div>`;
}
function typingLines() {
  // The words around the one being typed, so that long texts stay in view.
  const words = typing.text.split(" ");
  let place = 0;
  const marked = words.map((word, w) => {
    const from = place;
    place += word.length + 1;
    const letter = (char, at) => `<span class="${at < typing.at ? "past" : at === typing.at ? `here ${typing.slipped ? "slip" : ""}` : ""}">${char === " " ? "&nbsp;" : escapeText(char)}</span>`;
    return { from, to: place, html: `<span class="typed-word">${[...word].map((char, i) => letter(char, from + i)).join("")}${w < words.length - 1 ? letter(" ", from + word.length) : ""}</span>` };
  });
  const now = marked.findIndex(({ to }) => typing.at < to), start = Math.max(0, Math.floor(now / 5) * 5 - 5);
  return marked.slice(start, start + 20).map(({ html }) => html).join("");
}
function typingBody() {
  if (typing.ended) {
    const { wpm, accuracy } = typingStats(), hard = Object.entries(typing.slips).sort((a, b) => b[1] - a[1]).slice(0, 4), passed = typing.stars >= 2, next = typing.i + 1 < typingLevels.length;
    return `<div class="simple-card typing-done">${ayilHead(passed ? "cheering complete-ayil" : "")}<h1>${passed ? "Well typed!" : "Keep at it!"}</h1>${starRow(typing.stars)}<div class="typing-stats"><span><b>${wpm}</b> words a minute</span><span><b>${accuracy}%</b> right</span></div>${hard.length ? `<p>Practice these: ${hard.map(([key]) => `<b class="hard-key" lang="he">${key === " " ? "space" : escapeText(key)}</b>`).join(" ")}</p>` : "<p>Not one slip!</p>"}${passed ? "" : "<p>Get 80% right to open the next level. Slow and correct comes first.</p>"}
      <div class="typing-buttons">${passed && next ? `<button class="check-button" data-typing="${typing.i + 1}">Next level</button>` : ""}<button class="check-button ${passed ? "quiet" : ""}" data-typing="${typing.i}">Try again</button><button class="check-button quiet" data-typing="list">All levels</button></div></div>`;
  }
  const next = typing.text[typing.at], finger = fingerOf[next];
  return `<div id="typing-stats" class="typing-stats">${statsLine()}</div><div class="typing-text" lang="he" dir="rtl" aria-label="Type this">${typingLines()}</div>
    <p class="typing-hint" aria-live="off">${next === " " ? "Press the <b>space bar</b> with your thumb" : `<b lang="he">${escapeText(next)}</b> with your <b>${fingerNames[finger]}</b>`}</p>${keyboardPicture(next)}${handsPicture(finger)}`;
}
function drawTyping() { const body = document.getElementById("typing-body"); if (body) body.innerHTML = typingBody(); showXp(); }
function renderTyping() {
  document.getElementById("app-view").className = "view-wrap typing-view";
  if (!dictionary) { loadDictionary(render); return `<div class="simple-card"><p>Opening the typing course…</p></div>`; }
  if (typing) return `<div class="lesson-top"><button class="close-lesson" data-typing="list" aria-label="Back to all levels">×</button><h1 class="typing-title">${typing.level.stage}: ${typing.level.title}</h1></div><div id="typing-body">${typingBody()}</div>`;
  const best = Math.max(0, ...Object.values(state.typing).map((item) => item.wpm)), stars = Object.values(state.typing).reduce((sum, item) => sum + item.stars, 0), now = typingLevels.findIndex((_, i) => typingDone(i) < 2);
  const stages = [...new Set(typingLevels.map((level) => level.stage))];
  return `<div class="grid-top"><div><p class="eyebrow">TYPING</p><h1>Type in Hebrew</h1><p>Learn where every letter is, a few keys at a time. Rest your pointer fingers on <b lang="he">כ</b> and <b lang="he">ח</b>, the keys with the little bumps (F and J), and try not to look down.</p></div></div>
    <div class="typing-summary"><span><b>${stars}</b> stars</span><span><b>${best}</b> best words a minute</span><span><b>${typingLevels.filter((_, i) => typingDone(i) >= 2).length}</b> of ${typingLevels.length} levels</span></div>
    ${now >= 0 ? `<button class="check-button" data-typing="${now}">${now ? "Keep going" : "Start"}: ${typingLevels[now].title}</button>` : ""}
    ${stages.map((stage) => `<h2 class="typing-stage">${stage}</h2><div class="typing-levels">${typingLevels.map((level, i) => [level, i]).filter(([level]) => level.stage === stage).map(([level, i]) => `<button class="typing-level ${typingDone(i) >= 2 ? "done" : ""} ${i === now ? "now" : ""}" ${typingOpen(i) ? `data-typing="${i}"` : "disabled"}><small>${i + 1}</small><strong>${level.title}</strong>${typingOpen(i) ? starRow(typingDone(i)) : `<span aria-label="locked">🔒</span>`}</button>`).join("")}</div>`).join("")}`;
}
function handleTypingClick(target) {
  if (target.dataset.key !== undefined) { pressKey(target.dataset.key); return true; }
  const go = target.dataset.typing;
  if (go === undefined) return false;
  clearInterval(typing?.clock);
  if (go === "list") { typing = null; render(); window.scrollTo(0, 0); } else startTyping(Number(go));
  return true;
}
document.addEventListener("keydown", (event) => {
  if (activeView !== "typing" || activeCourse || !typing || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  if (typing.ended) { if (event.key === "Enter" && !event.target.closest("button")) { event.preventDefault(); startTyping(typing.stars >= 2 && typing.i + 1 < typingLevels.length ? typing.i + 1 : typing.i); } return; }
  const key = codeToKey[event.code] ?? (/^[א-ת.,/ ']$/.test(event.key) ? event.key : undefined);
  if (key === undefined) return;
  event.preventDefault();
  if (!event.repeat) pressKey(key);
});
