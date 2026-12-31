// The questions of the Aleph-Beis unit. The letters themselves are in letters.js.
// The five levels teach the letters, with a mix of question types. After them come the challenges (letterChallenges), which all open
// when the five levels are finished, in any order, and are not needed to go on to the next unit.
// A lesson has 8 questions for the youngest age group, and 4 more for each older one (questionCount in nikud.js).
// Three kinds are drawn here: “hunt” (tap every letter that is asked for), “race” (tap the letters in order), and the row of
// letters for “what comes next.” The others use the boards of gemara-games.js.
const letterChallenges = [
  { challenge: "alike", title: "Look-alikes", about: "Letters that are easy to mix up", preview: "ד ר · ה ח · ם ס" },
  { challenge: "dots", title: "Dots & sounds", about: "What a dot changes, and which letters sound the same", preview: "בּ ב · שׁ שׂ" },
  { challenge: "order", title: "What comes next?", about: "The order of the {aleph-beis||aleph-bet|aleph-beth}", preview: "א ב ג ＿ ה" },
  { challenge: "finals", title: "End-of-word letters", about: "The five letters that change their shape", preview: "כ ך · מ ם · נ ן" },
  { challenge: "words", title: "Letters in words", about: "Find letters inside real words", preview: "שָׁלוֹם" },
  { challenge: "hunt", title: "Letter hunt", about: "Tap every one you can find", preview: "ב כ ב נ ב" },
  { challenge: "mix", title: "The big mix", about: "Every letter and every kind of question", preview: "א עד ת" },
  { challenge: "race", title: "{Aleph-Beis||Aleph-Bet|Aleph-Beth} race", about: "Tap every letter in order and beat your best time", preview: "א ← ת" }
];
const alephBeis = [..."אבגדהוזחטיכלמנסעפצקרשת"]; // the order of the letters, without dots or end-of-word shapes
const finalPairs = [["כ", "ך"], ["מ", "ם"], ["נ", "ן"], ["פ", "ף"], ["צ", "ץ"]];
// Letters that look alike, for the look-alike games.
const alikeLetters = ["ד ר", "ה ח", "ו ז", "ו ן", "ם ס", "ט מ", "ג נ", "ע צ", "ב כ", "ך ן", "ך ר", "י ו", "ף ץ"];
const letterFace = (ch) => `<span class="letter-face" lang="he">${ch}</span>`;

// Makes the questions for a list of letters. main: the letters to ask about. taught: the ones that wrong answers may come from.
function letterKinds(main, taught) {
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const wrongCount = ageGroups.indexOf(ageRule()) === 0 ? 2 : 3;
  const queueUp = shuffled(main);
  // Every letter is asked about before any of them comes up again.
  const next = (test = () => true) => {
    let at = queueUp.findIndex(test);
    if (at < 0) { queueUp.push(...shuffled(main)); at = queueUp.findIndex(test); }
    return queueUp.splice(at, 1)[0];
  };
  const looks = (letter) => letter.like.split(" ");
  // Wrong answers: one that looks alike when there is one, and then any others.
  const others = (letter, count, test = () => true) => {
    const list = shuffled(taught.filter((other) => other.ch !== letter.ch && test(other)));
    return [...list.filter((other) => looks(letter).includes(other.ch)).slice(0, 1), ...list.filter((other) => !looks(letter).includes(other.ch))].slice(0, count);
  };
  const note = (letter) => `<span class="note-letter" lang="he">${letter.ch}</span> is ${letter.name}. ${letter.note}`;
  const several = (count) => { const list = []; while (list.length < count) { const letter = next(); if (!list.includes(letter)) list.push(letter); } return list; };
  const items = (list) => list.map((letter) => ({ word: letter.ch, answer: letter.name }));
  const pairs = (list) => list.map((letter) => `${hebrewKey(letter.ch)} ${letter.name}`).join(" · ");
  const known = (ch) => taught.some((letter) => letter.ch[0] === ch);
  const nameOf = (ch) => (taught.find((letter) => letter.ch === ch) || taught.find((letter) => letter.ch[0] === ch)).name;
  const row = alephBeis.filter(known);
  // A piece of the aleph-beis where every letter has been taught.
  const run = (size) => { const from = Math.floor(Math.random() * (row.length - size + 1)); return row.slice(from, from + size); };
  const place = (ch) => alephBeis.indexOf(ch);
  const strip = (list, hole) => `<span class="letter-strip">${list.map((ch, i) => (i === hole ? `<span class="game-blank" aria-label="missing letter"></span>` : `<span>${ch}</span>`)).join("")}</span>`;
  // The first level has only a few letters, so it shows three in a row, and letters that are shown can be wrong answers too.
  const showing = row.length > 6 ? 4 : 3;
  const far = (ch, from) => Math.min(4, Math.abs(place(ch) - place(from)));
  const near = (ch, list) => [...shuffled(row.filter((other) => !list.includes(other))).sort((a, b) => far(a, ch) - far(b, ch)), ...shuffled(list.filter((other) => other !== ch))].slice(0, wrongCount);
  const orderNote = (from, to) => `The order is ${hebrewKey(alephBeis.slice(Math.max(0, from), to + 1).join(" "))}`;
  // The words that beginners read. Words with a letter that has not been taught are left out.
  const words = () => shuffled(keriahSets.early.flatMap((level) => level.words)).filter(([word]) => !/[ ־]/.test(word) && allowedWord([word, "word"]) && clusters(word).length >= 2 && clusters(word).length <= 5).filter(([word], i, all) => all.findIndex(([other]) => other === word) === i);
  const board = (target, fakes, size, count) => shuffled([...Array(count).fill(target), ...Array.from({ length: size - count }, (_, i) => fakes[i % fakes.length])]);
  const kinds = {
    name() {
      const letter = next();
      return { prompt: "What is the name of this letter?", term: letter.ch, options: [letter, ...others(letter, wrongCount)].map((item) => item.name), note: note(letter) };
    },
    find() {
      const letter = next();
      return { prompt: `Which letter is ${letter.name}?`, term: letter.name, options: [letter, ...others(letter, wrongCount)].map((item) => item.ch), letters: true, note: note(letter) };
    },
    sound() {
      const letter = next((item) => item.sound);
      return { prompt: `Which letter makes the “${letter.sound}” sound?`, term: letter.sound, options: [letter, ...others(letter, wrongCount, (other) => other.sound !== letter.sound)].map((item) => item.ch), letters: true, note: note(letter) };
    },
    truth() {
      const letter = next();
      const right = Math.random() < .5;
      const shown = right ? letter : others(letter, 1)[0];
      return { cue: "True or false", prompt: `True or false: this is ${shown.name}.`, term: letter.ch, options: right ? ["True", "False"] : ["False", "True"], fixed: true, note: note(letter) };
    },
    match() {
      const list = several(4);
      return { kind: "match", cue: "Matching", prompt: "Match each letter to its name.", term: "", options: [], items: items(list), left: shuffled([0, 1, 2, 3]), right: shuffled([0, 1, 2, 3]), note: pairs(list) };
    },
    swap() {
      const list = several(4);
      const order = [0, 1, 2, 3];
      const [a, b] = shuffled(order);
      [order[a], order[b]] = [order[b], order[a]];
      return { kind: "swap", cue: "Swap", prompt: "Two names switched places. Tap them both to swap them back.", term: "", options: [], items: items(list), order, note: pairs(list) };
    },
    hunt() {
      const letter = next();
      const size = 12;
      const count = 3 + Math.floor(Math.random() * 3);
      return { kind: "hunt", cue: "Letter hunt", prompt: `Tap every ${letter.name}. There are ${count}.`, term: "", options: [], target: letter.ch, items: board(letter.ch, shuffled(others(letter, 5).map((item) => item.ch)), size, count), note: note(letter) };
    },
    odd() {
      const both = alikeLetters.map((pair) => shuffled(pair.split(" "))).filter((pair) => pair.every((ch) => taught.some((letter) => letter.ch === ch)) && pair.some((ch) => main.some((letter) => letter.ch === ch)));
      if (!both.length) return kinds.hunt();
      const [one, many] = pick(both);
      return { kind: "hunt", cue: "Odd one out", prompt: "One letter is not like the others. Tap it.", term: "", options: [], target: one, single: true, items: board(one, [many], 12, 1), note: `${hebrewKey(one)} is ${nameOf(one)}. The others are ${nameOf(many)}, ${hebrewKey(many)}.` };
    },
    next() {
      const list = run(showing);
      return { cue: "What comes next?", prompt: "Which letter comes next?", term: strip(list, showing - 1), options: [list.at(-1), ...near(list.at(-1), list)], letters: true, note: orderNote(place(list[0]), place(list.at(-1))) };
    },
    before() {
      const list = run(showing);
      return { cue: "What comes before?", prompt: "Which letter comes right before these?", term: strip(list, 0), options: [list[0], ...near(list[0], list)], letters: true, note: orderNote(place(list[0]), place(list.at(-1))) };
    },
    missing() {
      const list = run(showing);
      const hole = 1 + Math.floor(Math.random() * (showing - 2));
      return { cue: "What is missing?", prompt: "Which letter is missing?", term: strip(list, hole), options: [list[hole], ...near(list[hole], list)], letters: true, note: orderNote(place(list[0]), place(list.at(-1))) };
    },
    line(size = 4) {
      const list = run(size);
      let tiles = shuffled(list);
      while (tiles.join("") === list.join("")) tiles = shuffled(list);
      return { kind: "build", cue: "Put them in order", prompt: inWording("Put the letters in the order of the {aleph-beis||aleph-bet|aleph-beth}, from right to left."), term: "", options: [], answer: list.join(""), tiles, note: orderNote(place(list[0]), place(list[size - 1])) };
    },
    line5() { return kinds.line(5); },
    line6() { return kinds.line(6); },
    // Two look-alikes, mixed up. Each letter goes under its own name.
    alike() {
      const [a, b] = pick(alikeLetters.map((pair) => pair.split(" ")));
      const list = shuffled([a, a, b, b]);
      return { kind: "sort", cue: "Sorting", prompt: "These look alike. Put each letter under its own name.", term: "", options: [], groups: [nameOf(a), nameOf(b)], items: list.map((ch) => ({ word: ch, group: ch === a ? 0 : 1 })), note: `${hebrewKey(a)} is ${nameOf(a)}. ${hebrewKey(b)} is ${nameOf(b)}.` };
    },
    which() {
      const [a, b] = shuffled(pick(alikeLetters).split(" "));
      return { cue: "Look closely", prompt: `Which one is ${nameOf(a)}?`, term: nameOf(a), options: [a, b], letters: true, note: `${hebrewKey(a)} is ${nameOf(a)}. ${hebrewKey(b)} is ${nameOf(b)}.` };
    },
    alikeHunt() {
      const [a, b] = shuffled(pick(alikeLetters).split(" "));
      const count = 4 + Math.floor(Math.random() * 3);
      return { kind: "hunt", cue: "Letter hunt", prompt: `Tap every ${nameOf(a)}. There are ${count}.`, term: "", options: [], target: a, items: board(a, [b], 12, count), note: `${hebrewKey(a)} is ${nameOf(a)}. ${hebrewKey(b)} is ${nameOf(b)}.` };
    },
    dotted() {
      const pairsOf = ["בּ ב", "כּ כ", "פּ פ", "שׁ שׂ", "תּ ת", "גּ ג", "דּ ד"].map((pair) => pair.split(" ").map((ch) => taught.find((letter) => letter.ch === ch))).filter(([a, b]) => a && b);
      const [a, b] = shuffled(pick(pairsOf));
      return Math.random() < .5
        ? { cue: "Look at the dot", prompt: `Which one says “${a.sound}”?`, term: a.sound, options: [a.ch, b.ch], letters: true, note: `${note(a)}` }
        : { cue: "Look at the dot", prompt: "What sound does this letter make?", term: a.ch, options: [a, b, ...others(a, 1, (other) => other.sound && other.sound !== a.sound && other.sound !== b.sound)].map((item) => `“${item.sound}”`), note: note(a) };
    },
    same() {
      const twins = (item) => item.sound && taught.some((other) => other.ch !== item.ch && other.sound === item.sound);
      if (!main.some(twins)) return kinds.sound();
      const letter = next(twins);
      const twin = pick(taught.filter((other) => other.ch !== letter.ch && other.sound === letter.sound));
      return { cue: "Same sound", prompt: `Which letter sounds the same as ${letter.name}?`, term: letter.ch, options: [twin, ...others(letter, wrongCount, (other) => other.sound && other.sound !== letter.sound)].map((item) => item.ch), letters: true, note: `${hebrewKey(letter.ch)} and ${hebrewKey(twin.ch)} both say “${letter.sound}.”` };
    },
    ending() {
      const [ch, end] = pick(finalPairs);
      const back = Math.random() < .4;
      const list = shuffled(finalPairs.filter(([other]) => other !== ch)).slice(0, wrongCount);
      return { cue: "End-of-word letters", prompt: back ? "This is how a letter looks at the end of a word. Which letter is it?" : "How does this letter look at the end of a word?", term: back ? end : ch, options: [back ? ch : end, ...list.map((pair) => pair[back ? 0 : 1])], letters: true, note: `${hebrewKey(ch)} turns into ${hebrewKey(end)} at the end of a word.` };
    },
    endMatch() {
      const list = shuffled(finalPairs).slice(0, 4);
      return { kind: "match", cue: "Matching", prompt: "Match each letter to the way it looks at the end of a word.", term: "", options: [], items: list.map(([ch, end]) => ({ word: ch, answer: letterFace(end) })), left: shuffled([0, 1, 2, 3]), right: shuffled([0, 1, 2, 3]), note: list.map(([ch, end]) => hebrewKey(`${ch} ${end}`)).join(" · ") };
    },
    endSort() {
      const list = shuffled(finalPairs);
      const mixed = shuffled([{ word: list[0][1], group: 0 }, { word: list[1][1], group: 0 }, { word: list[2][0], group: 1 }, { word: list[3][0], group: 1 }]);
      return { kind: "sort", cue: "Sorting", prompt: "Where in a word does each letter go?", term: "", options: [], groups: ["Only at the end", "Start or middle"], items: mixed, note: `The five end-of-word letters are ${hebrewKey(finalPairs.map((pair) => pair[1]).join(" "))}.` };
    },
    endWord() {
      const ends = finalPairs.map((pair) => pair[1]);
      const [word] = words().find(([item]) => ends.includes(clusters(item).at(-1)[0]));
      const end = clusters(word).at(-1)[0];
      const plain = finalPairs.find((pair) => pair[1] === end)[0];
      return { cue: "End-of-word letters", prompt: "Which letter does this word end with?", term: word, options: [end, plain, ...shuffled(ends.filter((ch) => ch !== end)).slice(0, wrongCount - 1)], letters: true, note: `${hebrewKey(word)} ends with ${hebrewKey(end)}, the end-of-word shape of ${hebrewKey(plain)}.` };
    },
    first() { return edge(0); },
    last() { return edge(-1); },
    inside() {
      const list = words();
      const has = (word, ch) => clusters(word).some((part) => part[0] === ch);
      const ch = next((item) => list.some(([word]) => has(word, item.ch[0]))).ch[0];
      const [word] = list.find(([item]) => has(item, ch));
      return { cue: "Letters in words", prompt: `Which word has a ${hebrewKey(ch)} in it?`, term: ch, options: [word, ...list.map(([item]) => item).filter((item) => !has(item, ch)).slice(0, wrongCount)], letters: true, note: `${hebrewKey(word)} has a ${hebrewKey(ch)}.` };
    },
    how() {
      const [word] = words().filter(([item]) => clusters(item).length >= 2)[0];
      const count = clusters(word).length;
      return { cue: "Letters in words", prompt: "How many letters does this word have?", term: word, options: [count, count + 1, count === 2 ? 4 : count - 1].map(String), note: `${hebrewKey(word)} has ${count} letters: ${hebrewKey(clusters(word).map((part) => part[0]).join(" "))}. The dots and lines are not letters.` };
    }
  };
  // The first or the last letter of a word. The letter at the other end is one of the wrong answers.
  function edge(at) {
    const [word] = words().find(([item]) => { const list = clusters(item).map((part) => part[0]); return new Set(list).size === list.length; });
    const list = clusters(word).map((part) => part[0]);
    const ch = list.at(at);
    const other = list.at(at ? 0 : -1);
    return { cue: "Letters in words", prompt: at ? "Which letter comes last in this word?" : "Which letter comes first in this word?", term: word, options: [ch, other, ...shuffled(alephBeis.filter((item) => !list.includes(item))).slice(0, wrongCount - 1)], letters: true, note: `Hebrew is read from right to left. ${hebrewKey(word)} ${at ? "ends" : "starts"} with ${hebrewKey(ch)}.` };
  }
  return kinds;
}
// The question kinds of a level or a challenge, and the switch in the teacher settings that each one belongs to.
const letterPlans = {
  level: ["name", "find", "hunt", "sound", "match", "next", "truth", "line", "swap", "odd", "missing"],
  alike: ["which", "alikeHunt", "alike", "odd"], dots: ["dotted", "same", "dotted", "hunt"], order: ["next", "line", "missing", "before", "line5"],
  finals: ["ending", "endMatch", "endWord", "endSort"], words: ["first", "inside", "last", "how"], hunt: ["hunt", "alikeHunt", "odd"],
  mix: ["name", "alikeHunt", "sound", "line5", "endWord", "match", "same", "alike", "inside", "missing", "swap", "ending", "last", "truth", "odd", "line6"]
};
const letterSwitch = { truth: "truth", match: "match", endMatch: "match", swap: "swap", alike: "sort", endSort: "sort", odd: "odd", hunt: "hunt", alikeHunt: "hunt", line: "lineup", line5: "lineup", line6: "lineup" };
function makeLetterQuestions(levelIndex) {
  const all = letterLevels.flatMap((level) => level.letters);
  const challenge = letterChallenges[levelIndex - letterLevels.length]?.challenge;
  if (challenge === "race") return raceQuestions();
  const taught = challenge ? all : letterLevels.slice(0, levelIndex + 1).flatMap((level) => level.letters);
  const main = !challenge ? letterLevels[levelIndex].letters : challenge === "dots" ? all.filter((letter) => letter.sound) : all;
  const kinds = letterKinds(main, taught);
  const count = questionCount();
  // The last level has mostly end-of-word letters, so it asks about those as well.
  const list = challenge ? letterPlans[challenge] : levelIndex === letterLevels.length - 1 ? [...letterPlans.level, "ending", "endMatch"] : letterPlans.level;
  const on = list.filter((kind) => typeOn(letterSwitch[kind] || "choice"));
  // With every kind that fits switched off, it is all multiple choice.
  const use = on.length ? on : ["name", "find"];
  const plan = [];
  while (plan.length < count) plan.push(...(plan.length || challenge ? shuffled(use) : [...use.slice(0, 2), ...shuffled(use.slice(2))]));
  const seen = new Set();
  const key = (question) => question.prompt + question.term + (question.answer || "") + (question.kind === "sort" ? question.groups : "");
  return plan.slice(0, count).map((kind) => {
    let question = kinds[kind]();
    for (let tries = 0; tries < 25 && seen.has(key(question)); tries += 1) question = kinds[tries < 12 ? kind : on.length ? shuffled(use)[0] : "name"]();
    seen.add(key(question));
    return { correct: 0, ...question };
  });
}

/* ---------- The Aleph-Beis race ---------- */
// The letters are all over the board, and are tapped in order. The best time of each race is kept on the device.
function raceQuestions() {
  const half = alephBeis.length / 2;
  const race = (id, prompt, order, extra = {}) => ({ correct: 0, kind: "race", id, cue: "Race", prompt, term: "", options: [], order, items: shuffled(order), note: "You found every letter in order!", ...extra });
  const first = race("first", "Tap the letters in order, from א to כ.", alephBeis.slice(0, half));
  const second = race("second", "Now from ל to ת.", alephBeis.slice(half));
  const whole = race("whole", inWording("The whole {aleph-beis||aleph-bet|aleph-beth}, from א to ת. Go!"), alephBeis);
  const age = ageGroups.indexOf(ageRule());
  if (age === 0) return [first, second, whole];
  // Hidden: the letters that were tapped do not change color, so there is less help.
  const hidden = race("hidden", "Again, from א to ת. This time the letters you tap stay white.", alephBeis, { hidden: true });
  return age === 1 ? [first, whole, hidden] : [whole, hidden, race("back", "The hardest one: go backward, from ת to א!", [...alephBeis].reverse())];
}
const raceTime = (ms) => `${(ms / 1000).toFixed(1)} seconds`;
const raceShown = () => Boolean(ageGroups.indexOf(ageRule())); // The youngest see their time at the end, with no clock running.
function runRaceClock() {
  clearInterval(game.clock);
  const mine = game;
  mine.clock = setInterval(() => {
    const clock = document.getElementById("race-clock");
    if (game !== mine || !clock || mine.time) { clearInterval(mine.clock); return; }
    if (raceShown()) clock.textContent = `${((Date.now() - mine.start) / 1000).toFixed(0)} s`;
  }, 200);
}

/* ---------- The boards ---------- */
const isLetterBoard = (question) => question.kind === "hunt" || question.kind === "race";
function letterBoard(question) {
  const off = answered ? "disabled" : "";
  if (question.kind === "hunt") {
    const looks = (ch, i) => { const mine = game.picked.includes(i); return !answered ? (mine ? "selected" : "") : ch === question.target ? (mine ? "correct" : "correct missed") : mine ? "incorrect" : ""; };
    return `<div class="letter-board" dir="rtl">${question.items.map((ch, i) => `<button class="letter-box ${looks(ch, i)}" data-game="p${i}" aria-pressed="${game.picked.includes(i)}" lang="he" ${off}>${ch}</button>`).join("")}</div>`;
  }
  const at = game.picked.length;
  const best = state.raceBest[question.id];
  const status = game.time ? `<strong>${raceTime(game.time)}!</strong> ${game.record ? "Your best time yet! ★" : `Your best is ${raceTime(best)}.`}` : at ? `Next: ${question.hidden || ageGroups.indexOf(ageRule()) ? `${at} of ${question.order.length} done` : hebrewKey(question.order[at])}` : `Tap ${hebrewKey(question.order[0])} to start.${best ? ` Your best is ${raceTime(best)}.` : ""}`;
  return `<div class="race-top"><span aria-live="polite">${status}</span><b id="race-clock">${game.start && !game.time && raceShown() ? `${((Date.now() - game.start) / 1000).toFixed(0)} s` : ""}</b></div>
    <div class="letter-board race" dir="rtl">${question.items.map((ch, i) => `<button class="letter-box ${game.picked.includes(i) && (!question.hidden || game.time) ? "correct" : ""} ${game.slip === i ? "slip" : ""}" data-game="p${i}" lang="he" ${off || (game.time ? "disabled" : "")}>${ch}</button>`).join("")}</div>`;
}
// 0 when it is right, 1 when it is wrong, null when nothing can be checked yet.
function letterAnswer(question) {
  if (question.kind === "race") return game.time ? 0 : null;
  if (!game.picked.length) return null;
  return question.items.every((ch, i) => (ch === question.target) === game.picked.includes(i)) ? 0 : 1;
}
function tapLetter(question, i) {
  if (question.kind === "hunt") {
    if (question.single) game.picked = game.picked.includes(i) ? [] : [i];
    else game.picked = game.picked.includes(i) ? game.picked.filter((item) => item !== i) : [...game.picked, i];
    return;
  }
  game.slip = null;
  if (game.time || game.picked.includes(i)) return;
  // A wrong letter shakes. It costs nothing but time.
  if (question.items[i] !== question.order[game.picked.length]) { game.slip = i; return; }
  if (!game.picked.length) { game.start = Date.now(); runRaceClock(); }
  game.picked.push(i);
  if (game.picked.length < question.order.length) return;
  game.time = Date.now() - game.start;
  const best = state.raceBest[question.id];
  game.record = !best || game.time < best;
  if (game.record) { state.raceBest = { ...state.raceBest, [question.id]: game.time }; saveState(); }
}
