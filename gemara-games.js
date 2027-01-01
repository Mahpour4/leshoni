// The Gemara unit: ten levels of 200 words each from gemara-bank.js, the most common words first.
// Every lesson has ten questions, one of each type below (or of the types that are on), and deals words that have not come up yet.
// Types with options use the usual lesson page. The others (match, swap, build, type) are drawn here, and tell the lesson
// whether they are right by setting selectedAnswer to 0 (right) or 1 (wrong).
// The Dikduk unit uses the same types where they fit (see dikdukTypes in dikduk.js). The teacher can turn each one off in Settings.
const questionTypes = [
  { id: "choice", label: "Multiple choice", where: "Aleph-Beis, Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "truth", label: "True or false", where: "Aleph-Beis, Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "find", label: "Find the word", where: "Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "fill", label: "Fill in the letters", where: "Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "phrase", label: "Fill in the word", where: "Tanach, Onkelos and Gemara" },
  { id: "match", label: "Matching", where: "Aleph-Beis, Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "swap", label: "Swap", where: "Aleph-Beis, Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "sort", label: "Sorting", where: "Aleph-Beis, Dikduk and Tanach, Onkelos" },
  { id: "build", label: "Build the word", where: "Dikduk, Tanach, Onkelos, Rashi and Gemara" },
  { id: "odd", label: "Odd one out", where: "Aleph-Beis, Dikduk, Tanach, Onkelos and Gemara" },
  { id: "type", label: "Type the answer", where: "Tanach, Onkelos, Rashi and Gemara" },
  { id: "torah", label: "Onkelos and the Torah", where: "Onkelos" },
  { id: "hunt", label: "Letter hunt", where: "Aleph-Beis" },
  { id: "lineup", label: "Letters in order", where: "Aleph-Beis" },
  { id: "order", label: "Put it in order", where: "Gemara phrases and Modern sentences" },
  { id: "reply", label: "Choose the reply", where: "Conversations", modern: true },
  { id: "listen", label: "Listen and choose", where: "Needs a Hebrew voice on the device", modern: true }
];
function typeOn(id) { return !state.typesOff.includes(id); }
// The types of a lesson's questions, in order: every type that is on comes up before any repeats, and an easy one opens the lesson.
// When none of the types that fit are on, it is all multiple choice.
function planTypes(fit, count) {
  const on = fit.filter(typeOn);
  const types = on.length ? on : ["choice"];
  const plan = [];
  while (plan.length < count) plan.push(...shuffled(types));
  plan.length = count;
  const easy = plan.findIndex((type) => type === "choice" || type === "truth");
  if (easy > 0) plan.unshift(...plan.splice(easy, 1));
  return plan;
}
const GEMARA_LEVEL = 200;
const gemaraLevels = Array.from({ length: Math.ceil(gemaraBank.length / GEMARA_LEVEL) }, (_, i) => ({
  title: `Words ${i * GEMARA_LEVEL + 1} to ${Math.min(gemaraBank.length, (i + 1) * GEMARA_LEVEL)}`,
  preview: gemaraBank.slice(i * GEMARA_LEVEL, i * GEMARA_LEVEL + 3).map(([word]) => word).join(" · ")
}));
// Common phrases for “finish the phrase”: the words, which one is left out, and the meaning.
const gemaraPhrases = [
  ["תָּנוּ רַבָּנַן", 1, "the Rabbis taught"], ["מַאי טַעְמָא", 1, "what is the reason"], ["תָּא שְׁמַע", 1, "come and hear"],
  ["שְׁמַע מִינָּה", 1, "infer from this"], ["מְנָא הָנֵי מִילֵּי", 2, "from where are these words derived"], ["אִיבָּעֵית אֵימָא", 0, "if you like, say"],
  ["קָא מַשְׁמַע לָן", 1, "it teaches us"], ["סָלְקָא דַּעְתָּךְ", 1, "you might think"], ["מַאי בֵּינַיְיהוּ", 1, "what is the difference between them"],
  ["הֵיכִי דָּמֵי", 1, "what is the case like"], ["אָמַר מָר", 1, "the master said"], ["לָא קַשְׁיָא", 1, "it is not a difficulty"],
  ["מַאי שְׁנָא", 1, "what is different"], ["דִּבְרֵי הַכֹּל", 1, "everyone agrees (the words of all)"], ["כּוּלֵּי עָלְמָא לָא פְּלִיגִי", 1, "everyone agrees (the whole world does not disagree)"],
  ["אִיכָּא דְּאָמְרִי", 1, "there are those who say"], ["הָכָא בְּמַאי עָסְקִינַן", 2, "what are we dealing with here"], ["בְּמַאי קָמִיפַּלְגִי", 1, "what do they disagree about"]
];
// Words of one kind, for “odd one out.” All of them are in the bank, which gives their meanings.
const gemaraKinds = {
  "numbers": "תְּרֵי חַד תְּלָתָא תְּמָנְיָא חַמְשָׁא",
  "question words": "מַאי אַמַּאי הֵיכִי הֵיכָא אֵימְתָא",
  "foods and drinks": "חַמְרָא בִּשְׂרָא רִפְתָּא חַלָּא קִמְחָא מִלְחָא חַסָּא בֵּיעֲתָא דֻּבְשָׁא",
  "animals": "גַּמְלָא כַּלְבָּא חִוְיָא תַּרְנְגוֹלָא אֲוָזָא סוּסְיָא עִגְלָא גַּדְיָא עוֹרְבָא עַכְבְּרָא",
  "people": "גַּבְרָא מַלְכָּא אִתְּתָא יָנוֹקָא אִמָּא רוֹפֵא טַבָּחָא דַּיָּין גַּנָּבָא רָעֲיָא",
  "places": "בֵּיתָא נַהֲרָא מָתָא יַמָּא פַּרְדֵּסָא שׁוּקָא",
  "times": "יוֹמָא שַׁתָּא יַרְחָא לֵילְיָא צַפְרָא אוּרְתָּא",
  "things people use": "גְּלִימָא קֻפָּה חָבִיתָא שְׁרָגָא סַכִּינָא נַרְגָּא קִדְרָא עַרְסָא"
};
const gemaraMeaning = new Map(gemaraBank);

/* ---------- Telling meanings apart ---------- */
// Two meanings that are close (“who said” and “he said”) are never offered against each other.
const smallWords = new Set("a an the of to in on at by for from with and or is are was were be been it its that this these those he she they we you i his her their our your my him them me us who which what as so if not no do does did has have had will would there here one ones let up out into than then but".split(" "));
const sameWord = { said: "say", says: "say", saying: "say", tell: "say", told: "say", spoke: "say", speak: "say", speaking: "say", taught: "teach", teaches: "teach", teaching: "teach", teacher: "teach", learn: "teach", learned: "teach", learning: "teach", went: "go", goes: "go", going: "go", gone: "go", came: "come", comes: "come", coming: "come", gave: "give", gives: "give", given: "give", giving: "give", took: "take", takes: "take", taken: "take", ate: "eat", eats: "eat", eating: "eat", did: "do", done: "do", made: "make", makes: "make", asked: "ask", asks: "ask", question: "ask", difficulty: "ask", difficult: "ask", objection: "ask", sold: "sell", sells: "sell", bought: "buy", wrote: "write", written: "write", maybe: "perhaps", matter: "thing", things: "thing", people: "person", men: "man", doubt: "perhaps", need: "need", needed: "need", needs: "need", want: "want", wish: "want", disagree: "argue", dispute: "argue", permitted: "permit", allowed: "permit", forbidden: "forbid", prohibition: "forbid", prohibited: "forbid", held: "hold", holds: "hold", opinion: "hold", town: "city", way: "road", masters: "master", owner: "master", sir: "master", obvious: "simple", clear: "simple" };
const stem = (word) => sameWord[word] || (word.length > 4 ? word.replace(/(ing|ed|es|s)$/, "") : word);
const tokens = (text) => text.toLowerCase().replace(/[^a-z’' -]/g, " ").split(/[\s-]+/).filter(Boolean);
function keyWords(meaning) {
  const all = tokens(meaning);
  const main = all.filter((word) => !smallWords.has(word));
  return { main: new Set(main.map(stem)), all: new Set(all) };
}
function tooClose(a, b) {
  const x = keyWords(a);
  const y = keyWords(b);
  // When one of them is only small words (“that is”), any word in common is too close.
  const [p, q] = x.main.size && y.main.size ? [x.main, y.main] : [x.all, y.all];
  return [...p].some((word) => q.has(word));
}

/* ---------- Dealing words and making questions ---------- */
const meaningOf = (word) => styleMeaning(word[1]);
const clusters = (word) => word.match(/[\u05d0-\u05ea][^\u05d0-\u05ea]*/g) || []; // each letter with its nekudos
const english = (text) => `<span class="game-english" lang="en" dir="ltr">${text}</span>`;
const finals = "ךםןףץ";
const hebrewKey = (text) => `<b lang="he" dir="rtl">${text}</b>`;
const pairNote = (words) => words.map((word) => `${hebrewKey(word[0])} ${meaningOf(word)}`).join(" · ");
const canBuild = ([word]) => !/[ ׳״]/.test(word) && clusters(word).length >= 3 && clusters(word).length <= 6;
const canFill = (word) => canBuild(word) && fillSpots(word[0]).length > 0;
// A missing א, ה, ו or י could be a matter of spelling, and the last letter can change its shape, so those are never left out.
function fillSpots(word) { return clusters(word).map((part, i, all) => (i < all.length - 1 && !"אהוי".includes(part[0]) ? i : -1)).filter((i) => i >= 0); }
const canType = ([, meaning]) => meaning.split(",").some((part) => tokens(part).filter((word) => !["a", "an", "the"].includes(word)).length <= 2) && !/[()]/.test(meaning);
// Deals words so that all of them come up before any repeats. words: the words to learn. seen: the places of the ones that have come up.
// pool: where the wrong options come from. phrases: for “fill in the word.”
function dealWords(words, seen, pool, phrases) {
  let fresh = shuffled(words.map((_, i) => i).filter((i) => !seen.includes(i)));
  const dealt = [];
  const possible = words.some(allowedWord);
  return {
    phrases: shuffled(phrases.some((phrase) => allowedMeaning(phrase[2])) ? phrases.filter((phrase) => allowedMeaning(phrase[2])) : phrases),
    // Takes `count` words that fit this type of question and whose meanings are far enough apart.
    take(count, test = () => true) {
      const taken = [];
      // New words first. When none of them fit, words that have come up before, and only then the ones of this lesson.
      const again = () => shuffled(words.map((_, i) => i).filter((i) => !dealt.includes(i)));
      for (const list of [() => fresh, again, () => shuffled(dealt)]) {
        for (const i of [...list()]) {
          if (taken.length === count) return taken;
          const word = words[i];
          if (!test(word) || (possible && !allowedWord(word)) || taken.some((other) => other[0] === word[0] || tooClose(meaningOf(other), meaningOf(word)))) continue;
          taken.push(word);
          if (!dealt.includes(i)) dealt.push(i);
          fresh = fresh.filter((item) => item !== i);
        }
        if (!fresh.length) { seen = []; fresh = again(); } // All of them have come up: start again.
      }
      return taken;
    },
    // Words that cannot be mixed up with the ones in `near`, or with each other. The same kind of word when there is one.
    others(near, count, test = () => true) {
      const picked = [];
      for (let tries = 0; picked.length < count && tries < 4000; tries += 1) {
        const word = pool[Math.floor(Math.random() * pool.length)];
        if (tries < 400 && word[3] !== near[0][3]) continue;
        if (test(word) && (tries > 3000 || allowedWord(word)) && [...near, ...picked].every((other) => other[0] !== word[0] && !tooClose(meaningOf(other), meaningOf(word)))) picked.push(word);
      }
      return picked;
    },
    // Whether there are enough words of a kind to choose from.
    plenty(kind) { return pool.filter((word) => word[3] === kind && allowedWord(word)).length >= 8; },
    seen() { return [...new Set([...seen, ...dealt])]; }
  };
}
// The questions of a lesson. Words are dealt to the longest questions first, while there is the most to choose from.
function makeWordQuestions(types, deal, count = 10) {
  const plan = planTypes(Object.keys(types), count);
  const made = [];
  ["match", "swap", "sort", "type", "fill", "build", "choice", "truth", "find", "phrase", "odd", "torah"].forEach((type) => plan.forEach((planned, i) => {
    if (planned === type) made[i] = { correct: 0, ...types[type](deal) };
  }));
  return made;
}
// A word, its meaning and, for words of Tanach, where it is.
const wordNote = (word) => `${pairNote([word])}${word[2] ? ` <span class="dikduk-source">${tanachRef(word[2])}</span>` : ""}${torahWord(word) ? ` · In the Torah: ${hebrewKey(torahWord(word))}` : ""}`;
// A word of Onkelos also has the word of the Torah that it translates.
const torahWord = (word) => (/\.\d/.test(word[2] || "") && word[4]) || "";
const gameItems = (words) => words.map((word) => ({ word: word[0], answer: meaningOf(word) }));
const wordTypes = {
  choice(deal) {
    const [word] = deal.take(1);
    return { cue: "Multiple choice", prompt: "What does this word mean?", term: word[0], options: [word, ...deal.others([word], 3)].map(meaningOf), note: wordNote(word) };
  },
  truth(deal) {
    const [word] = deal.take(1);
    const right = Math.random() < .5;
    const shown = right ? word : deal.others([word], 1)[0];
    return { cue: "True or false", prompt: `True or false: this word means “${meaningOf(shown)}.”`, term: word[0], options: right ? ["True", "False"] : ["False", "True"], fixed: true, note: wordNote(word) };
  },
  find(deal) {
    const [word] = deal.take(1);
    return { cue: "Find the word", prompt: "Which word means this?", term: english(meaningOf(word)), options: [word, ...deal.others([word], 3)].map((item) => item[0]), letters: true, note: wordNote(word) };
  },
  fill(deal) {
    const [word] = deal.take(1, canFill);
    const parts = clusters(word[0]);
    const spot = shuffled(fillSpots(word[0]))[0];
    const letter = parts[spot][0];
    const wrong = shuffled([..."בגדזחטלמנסעפצקרשתכ"].filter((item) => item !== letter && !finals.includes(item))).slice(0, 3);
    return { cue: "Fill in the letters", prompt: `Which letter is missing? The word means “${meaningOf(word)}.”`, term: parts.map((part, i) => (i === spot ? `<span class="game-blank" aria-label="missing letter"></span>` : part)).join(""), options: [letter, ...wrong], letters: true, note: wordNote(word) };
  },
  match(deal) {
    const words = deal.take(5);
    return { kind: "match", cue: "Matching", prompt: "Match each word to its meaning.", term: "", options: [], items: gameItems(words), left: shuffled(words.map((_, i) => i)), right: shuffled(words.map((_, i) => i)), note: pairNote(words) };
  },
  swap(deal) {
    const words = deal.take(4);
    const order = [0, 1, 2, 3];
    const [a, b] = shuffled(order);
    [order[a], order[b]] = [order[b], order[a]];
    return { kind: "swap", cue: "Swap", prompt: "Two meanings switched places. Tap them both to swap them back.", term: "", options: [], items: gameItems(words), order, note: pairNote(words) };
  },
  build(deal) {
    const [word] = deal.take(1, canBuild);
    const parts = clusters(word[0]);
    let tiles = shuffled(parts);
    while (tiles.join("") === parts.join("") && new Set(parts).size > 1) tiles = shuffled(parts);
    return { kind: "build", cue: "Build the word", prompt: "Put the letters in order to make the word that means this.", term: english(meaningOf(word)), options: [], answer: parts.join(""), tiles, note: wordNote(word) };
  },
  type(deal) {
    const [word] = deal.take(1, canType);
    return { kind: "type", cue: "Type the answer", prompt: "What does this word mean? Type it in English.", term: word[0], options: [], accept: [word[1], meaningOf(word)], note: wordNote(word) };
  }
};
const gemaraTypes = {
  ...wordTypes,
  phrase(deal) {
    const [phrase, blank, meaning] = deal.phrases.pop();
    const words = phrase.split(" ");
    const others = [...new Set(gemaraPhrases.filter(([other]) => other !== phrase).map(([other, i]) => other.split(" ")[i]))].filter((word) => !words.includes(word));
    return { cue: "Fill in the word", prompt: `Finish the phrase that means “${styleMeaning(meaning)}.”`, term: words.map((word, i) => (i === blank ? `<span class="game-blank wide" aria-label="missing word"></span>` : word)).join(" "), options: [words[blank], ...shuffled(others).slice(0, 3)], letters: true, note: `${hebrewKey(phrase)} ${styleMeaning(meaning)}` };
  },
  odd() {
    const find = (word) => [word, gemaraMeaning.get(word)];
    const wordsOf = (name) => shuffled(gemaraKinds[name].split(" ").map(find).filter(allowedWord));
    const [kind, other] = shuffled(Object.keys(gemaraKinds).filter((name) => wordsOf(name).length >= 3));
    const same = wordsOf(kind).slice(0, 3);
    const [odd] = wordsOf(other);
    return { cue: "Odd one out", prompt: "Three of these belong together. Which one does not?", term: "", options: [odd, ...same].map((word) => word[0]), letters: true, note: `The other three are ${kind}. ${pairNote([odd, ...same])}` };
  }
};
function makeGemaraQuestions(level) {
  const words = gemaraBank.slice(level * GEMARA_LEVEL, (level + 1) * GEMARA_LEVEL);
  const deal = dealWords(words, state.gemaraSeen[level] || [], gemaraBank, gemaraPhrases);
  const made = makeWordQuestions(gemaraTypes, deal);
  state.gemaraSeen = { ...state.gemaraSeen, [level]: deal.seen() };
  return made;
}

/* ---------- The types that are drawn here ---------- */
let game = {}; // what the learner has done on this question
function startGame() {
  const question = lesson[questionIndex];
  if (question.passive) selectedAnswer = 0;
  if (question.partly) question.partly = question.praise = null;
  game = { said: [], pairs: {}, held: null, order: question.order?.slice(), built: [], sorted: {}, typed: "", picked: [] };
}
const tidy = (text) => tokens(text).filter((word) => !["a", "an", "the"].includes(word)).join(" ");
// True when one letter is wrong, missing or extra.
function oneOff(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
function typedRight(question) {
  const mine = tidy(game.typed);
  const right = question.accept.flatMap((meaning) => [meaning, ...meaning.split(/[,()]/)]).map(tidy).filter(Boolean);
  return right.some((answer) => mine === answer || meansSame(mine, answer));
}
// The other words that are right as well, from synonyms.js, read the first time they are needed.
let sameTable = null;
function readSame() {
  if (sameTable) return sameTable;
  const same = new Map();
  const add = (a, b) => same.set(a, (same.get(a) || new Set()).add(b));
  sameMeaning.trim().split("\n").forEach((line) => { const [word, ...others] = line.split(" "); others.forEach((other) => { add(word, other); add(other, word); }); });
  const odd = new Map();
  oddForms.trim().split("\n").forEach((line) => { const [word, ...forms] = line.split(" "); forms.forEach((form) => odd.set(form, [...(odd.get(form) || []), word])); });
  // Every English word the app knows. A slip in spelling is forgiven only when it does not make another word, such as dream for dread.
  const known = new Set([...same.keys(), ...odd.keys()]);
  [chumashBank, naviBank, ketuvimBank, onkelosBank, rashiBank].flat().forEach((text) => text.split("\n").forEach((line) => tokens(line.split("|")[1] || "").forEach((word) => known.add(word))));
  gemaraBank.forEach(([, meaning]) => tokens(meaning).forEach((word) => known.add(word)));
  sameTable = { same, odd, known };
  return sameTable;
}
// The ways to read a word: [the plain word, its ending]. “tossed” is toss + ed, and so is “threw” (throw + ed).
function wordReadings(word) {
  const list = [[word, ""]];
  const add = (stem, ending) => { if (stem.length >= 2) list.push([stem, ending]); };
  (readSame().odd.get(word) || []).forEach((stem) => { add(stem, "ed"); add(stem, "s"); });
  const cut = (ending, name) => {
    if (!word.endsWith(ending)) return;
    const stem = word.slice(0, -ending.length);
    add(stem, name);
    if (ending !== "s") add(`${stem}e`, name);
    if (/([b-df-hj-np-tv-z])\1$/.test(stem)) add(stem.slice(0, -1), name);
  };
  cut("s", "s"); cut("es", "s"); cut("ed", "ed"); cut("ing", "ing");
  if (word.endsWith("ies")) add(`${word.slice(0, -3)}y`, "s");
  if (word.endsWith("ied")) add(`${word.slice(0, -3)}y`, "ed");
  // Put, set, cut and the like do not change in the past.
  if (/^(put|set|cut|shut|hit|cast|hurt|spread|split|let|burst|shed|bid|rid|beat)$/.test(word)) add(word, "ed");
  return list;
}
// Hebrew has one word for “he” or “she” and “it.”
const samePairs = new Set(["he it", "it he", "she it", "it she", "him it", "it him", "her it", "it her", "his its", "its his", "her its", "its her"]);
// Two letters next to each other that switched places.
function mixedUp(a, b) {
  if (a.length !== b.length) return false;
  const i = [...a].findIndex((letter, n) => letter !== b[n]);
  return i >= 0 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}
// One and many count as the same: “yard” for “courtyards.”
function sameWords(a, b) {
  if (a === b || samePairs.has(`${a} ${b}`) || (b.length >= 5 && !readSame().known.has(a) && (oneOff(a, b) || mixedUp(a, b)))) return true;
  const { same } = readSame();
  if (same.get(a)?.has(b)) return true;
  return wordReadings(a).some(([x, end]) => wordReadings(b).some(([y, other]) => (end === other || (end !== "ed" && end !== "ing" && other !== "ed" && other !== "ing")) && (x === y || same.get(x)?.has(y))));
}
function meansSame(mine, answer) {
  // “The words of” and “the words” are the same here.
  const words = (text) => { const list = text.split(" "); while (list.length > 1 && list.at(-1) === "of") list.pop(); return list; };
  const a = words(mine);
  const b = words(answer);
  return a.length === b.length && a.every((word, i) => sameWords(word, b[i]));
}
// 0 when the answer is right, 1 when it is wrong, null when it is not finished.
/* ---------- Partly right answers ---------- */
// Words that can stand in more than one place of a modern sentence: גם הם and הם גם.
const freeWords = new Set("גם היום מחר אתמול עכשיו אולי בבקשה כבר תמיד לפעמים פה בבוקר בערב בלילה באמת".split(" "));
// The places of the tiles that are in the right order with each other: the longest row that goes up.
function tilesInOrder(question) {
  const want = question.wide ? question.answerText.split(" ") : clusters(question.answer), used = new Set();
  const at = game.built.map((i) => { const k = want.findIndex((text, n) => text === question.tiles[i] && !used.has(n)); used.add(k); return k; });
  const best = at.map(() => 1), from = at.map(() => -1);
  at.forEach((_, i) => { for (let j = 0; j < i; j += 1) if (at[j] < at[i] && best[j] + 1 > best[i]) { best[i] = best[j] + 1; from[i] = j; } });
  const row = [];
  for (let i = best.indexOf(Math.max(...best)); i >= 0; i = from[i]) row.unshift(i);
  return { at, row };
}
// True when the sentence is right with one free word in another place.
function freeOrder(question) {
  if (question.kind !== "build" || !question.wide || !isModern(activeCourse) || game.built.length < question.tiles.length) return false;
  const { at } = tilesInOrder(question);
  return at.some((_, i) => freeWords.has(plainHebrew(question.tiles[game.built[i]])) && at.filter((_, j) => j !== i).every((place, j, rest) => !j || rest[j - 1] < place));
}
// What was right in a wrong answer. “almost”: one word of a sentence is out of place, and it counts. Otherwise at least half is right: it costs
// nothing, and the question comes back later.
function partlyRight(question) {
  const some = (done, all, what) => (done * 2 >= all ? { done, all, what } : null);
  if (question.kind === "build") {
    const all = question.tiles.length, done = tilesInOrder(question).row.length;
    return question.wide && all >= 4 && all - done === 1 ? { almost: true, done, all, what: "words in place" } : all >= 3 ? some(done, all, question.wide ? "words in place" : "letters in place") : null;
  }
  if (question.kind === "match") return some(question.items.filter((_, i) => game.pairs[i] === i).length, question.items.length, "matches right");
  if (question.kind === "sort") return some(question.items.filter((item, i) => game.sorted[i] === item.group).length, question.items.length, "right");
  return null;
}
function gameAnswer(question) {
  if (question.passive) return passiveReady(question) ? 0 : null;
  if (isLetterBoard(question)) return letterAnswer(question);
  if (question.kind === "match") return Object.keys(game.pairs).length < question.items.length ? null : question.items.every((_, i) => game.pairs[i] === i) ? 0 : 1;
  if (question.kind === "swap") return game.order.every((item, i) => item === question.order[i]) ? null : game.order.every((item, i) => item === i) ? 0 : 1;
  if (question.kind === "build") return game.built.length < question.tiles.length ? null : game.built.map((i) => question.tiles[i]).join("") === question.answer || freeOrder(question) ? 0 : 1;
  if (question.kind === "sort") return Object.keys(game.sorted).length < question.items.length ? null : question.items.every((item, i) => game.sorted[i] === item.group) ? 0 : 1;
  return tidy(game.typed) ? (typedRight(question) ? 0 : 1) : null;
}
function gameBoard(question) {
  if (question.kind === "daf") return dafBoard(question);
  if (question.passive) return modernBoard(question);
  const off = answered ? "disabled" : "";
  const mark = (right) => (answered ? (right ? "correct" : "incorrect") : "");
  let board = "";
  if (question.kind === "match") {
    const pairNumber = (i) => Object.keys(game.pairs).indexOf(String(i)) + 1;
    const badge = (n) => (n ? `<i class="game-badge n${n}">${n}</i>` : "");
    const ownerOf = (i) => Object.keys(game.pairs).find((key) => game.pairs[key] === i);
    board = `<div class="game-match ${question.lines ? "match-lines" : ""}"><div>${question.right.map((i) => { const owner = ownerOf(i); return `<button class="answer-option ${game.held === `e${i}` ? "selected" : ""} ${mark(Number(owner) === i)}" data-game="e${i}" ${off}>${badge(owner === undefined ? 0 : pairNumber(owner))}<span>${question.items[i].answer}</span></button>`; }).join("")}</div>
      <div>${question.left.map((i) => `<button class="answer-option game-hebrew ${game.held === `h${i}` ? "selected" : ""} ${mark(game.pairs[i] === i)}" data-game="h${i}" ${off}>${badge(i in game.pairs ? pairNumber(i) : 0)}<span lang="he" dir="rtl">${question.items[i].word}</span></button>`).join("")}</div></div>`;
  } else if (question.kind === "swap") {
    board = `<div class="game-swap">${game.order.map((item, i) => `<div><button class="answer-option ${game.held === `s${i}` ? "selected" : ""} ${mark(item === i)}" data-game="s${i}" aria-pressed="${game.held === `s${i}`}" ${off}>${question.items[item].answer}</button><b lang="he" dir="rtl">${question.items[i].word}</b></div>`).join("")}</div>`;
  } else if (question.kind === "sort") {
    board = `<div class="game-sort">${question.items.map((item, i) => `<div><b lang="he" dir="rtl">${item.word}</b><div role="group" aria-label="Group">${question.groups.map((group, n) => `<button class="answer-option ${game.sorted[i] === n ? "selected" : ""} ${answered && (n === item.group || game.sorted[i] === n) ? mark(n === item.group) : ""}" data-game="g${i * 10 + n}" aria-pressed="${game.sorted[i] === n}" ${off}>${group}</button>`).join("")}</div></div>`).join("")}</div>`;
  } else if (question.kind === "build") {
    const good = answered && selectedAnswer !== 0 ? tilesInOrder(question).row : [];
    const tile = (i, name, place) => `<button class="game-tile ${name === "u" ? mark(selectedAnswer === 0 || good.includes(place)) : ""}" data-game="${name}${i}" lang="he" ${off}>${question.tiles[i]}</button>`;
    board = `<div class="game-build ${question.wide ? "wide-tiles" : ""}" dir="rtl"><div class="game-slots" aria-label="Your word">${question.tiles.map((_, place) => (place < game.built.length ? tile(game.built[place], "u", place) : `<span class="game-slot"></span>`)).join("")}</div>
      ${answered ? "" : `<div class="game-tiles" aria-label="Letters">${question.tiles.map((_, i) => (game.built.includes(i) ? `<span class="game-slot used"></span>` : tile(i, "t"))).join("")}</div>`}</div>`;
  } else if (isLetterBoard(question)) board = letterBoard(question);
  else {
    board = `<input id="game-typed" class="game-input ${mark(selectedAnswer === 0)}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Type the meaning" aria-label="The meaning in English" value="${game.typed.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}" ${off} />`;
  }
  return `<div class="game-board">${board}${celebrateNow ? `<div class="answer-option correct game-won">You got it!${celebration(ANSWER_COINS)}</div>` : ""}</div>`;
}
function handleGameClick(target) {
  const move = target.dataset.game;
  if (!move || answered || !activeCourse) return false;
  const question = lesson[questionIndex];
  const i = Number(move.slice(1));
  if (question.passive) { if (question.kind === "daf" && game.said.includes(i)) game.said = game.said.filter((item) => item !== i); else game.said.push(i); }
  else if (isLetterBoard(question)) tapLetter(question, i);
  else if (question.kind === "match") {
    const hebrew = move[0] === "h";
    const owner = hebrew ? (i in game.pairs ? String(i) : undefined) : Object.keys(game.pairs).find((key) => game.pairs[key] === i);
    if (owner !== undefined) { delete game.pairs[owner]; game.held = move; } // Tapping a pair takes it apart.
    else if (game.held === move) game.held = null;
    else if (game.held && game.held[0] !== move[0]) {
      const held = Number(game.held.slice(1));
      game.pairs[hebrew ? i : held] = hebrew ? held : i;
      game.held = null;
    } else game.held = move;
  } else if (question.kind === "swap") {
    if (game.held === null) game.held = move;
    else {
      const held = Number(game.held.slice(1));
      [game.order[held], game.order[i]] = [game.order[i], game.order[held]];
      game.held = null;
    }
  } else if (question.kind === "sort") game.sorted[Math.floor(i / 10)] = i % 10;
  else if (move[0] === "t") game.built.push(i);
  else game.built = game.built.filter((item) => item !== i);
  selectedAnswer = gameAnswer(question);
  if (question.kind === "race" && selectedAnswer === 0) { checkAnswer(); return true; } // The race is over by itself.
  render();
  document.querySelector(`[data-game="${move}"], [data-game="${question.kind === "build" ? (move[0] === "t" ? "u" : "t") + i : move}"]`)?.focus({ preventScroll: true });
  return true;
}
document.addEventListener("input", (event) => {
  if (event.target.id !== "game-typed" || answered) return;
  game.typed = event.target.value;
  selectedAnswer = gameAnswer(lesson[questionIndex]);
  document.querySelector("[data-action=check]").disabled = selectedAnswer === null;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.id === "game-typed" && !event.repeat) { event.preventDefault(); checkAnswer(); document.querySelector("[data-action=next]")?.focus({ preventScroll: true }); }
});
