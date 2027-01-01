/* ---------- The Modern Hebrew program ---------- */
// A program of its own, turned on in Settings with “Type of Hebrew.” It follows the lesson plans in modern-plans-1.js, -2.js and -3.js:
// thirteen grades, each a city on the map, and a college lesson under it, with five units of three lessons, a grade check, and practice from the dictionary (dictionary.js).
const isModernSide = () => state.side === "modern";
const isModern = (course) => Boolean(course?.modern);
const plainHebrew = (text) => text.replace(/[\u0591-\u05c7]/g, "");
const modernGradeIds = ["k", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "college"];
// Students see Lesson 1 to Lesson 14. Only the teacher’s lesson plans say which school grade each one is made for.
const COLLEGE = 13;
const gradeTitle = (i) => `Lesson ${i + 1}`;
const schoolLevel = (i) => (i === 0 ? "kindergarten level" : i === COLLEGE ? "college level" : `grade ${i} level`);
// Where each city is on the drawn map, in percent. The drawing is not to scale.
const modernCities = [
  ["Metula", "מְטוּלָה", 612, 96, "🏔️"], ["Tzfat", "צְפַת", 580, 170, "🎨"], ["Akko", "עַכּוֹ", 487, 166, "⛵"], ["Haifa", "חֵיפָה", 442, 232, "🚢"],
  ["Tiberias", "טְבֶרְיָה", 602, 245, "🐟"], ["Afula", "עֲפוּלָה", 522, 288, "🌾"], ["Netanya", "נְתַנְיָה", 418, 356, "🌊"], ["Tel Aviv", "תֵּל אָבִיב", 404, 434, "🏙️"],
  ["Jerusalem", "יְרוּשָׁלַיִם", 545, 500, "🕍"], ["Ashdod", "אַשְׁדּוֹד", 356, 538, "⚓"], ["Be’er Sheva", "בְּאֵר שֶׁבַע", 392, 655, "🐪"], ["Mitzpe Ramon", "מִצְפֵּה רָמוֹן", 412, 812, "🌌"], ["Eilat", "אֵילַת", 430, 1046, "🐠"],
  ["Mount Scopus", "הַר הַצּוֹפִים", 0, 0, "🎓"] // The college lesson. It has a card under the map.
];
// The owner's picture, israel-map.png, is 864 by 1152. The numbers of a city are its place in it. These have their name on the left, where there is room.
const MAP_SIZE = [864, 1152], nameOnLeft = ["Akko", "Haifa", "Afula"];
const kindNames = { m: "naming words", f: "naming words", n: "naming words", v: "action words", a: "describing words" };

/* The plans, read into units */
function readUnits(text) {
  return text.trim().split(/\n?^# /m).filter(Boolean).map((block) => {
    const [head, ...lines] = block.split("\n");
    const [title, he, goal] = head.split("|");
    const unit = { title, he, goal, words: [], sentences: [], talk: [], people: [] };
    lines.forEach((line) => {
      const parts = line.slice(2).split("|");
      if (line[0] === "G") [unit.point, unit.explain] = parts;
      else if (line[0] === "W") unit.words.push([parts[0], parts[1], "", parts[3], parts[2], parts[4] || ""]);
      else if (line[0] === "S") unit.sentences.push(parts);
      else if (line[0] === "P") unit.people = parts;
      else if (line[0] === "T") unit.activity = parts[0];
      else if (line[0] === "A" || line[0] === "B") unit.talk.push({ who: line[0], he: parts[0], en: parts[1] });
    });
    return unit;
  });
}
const STEPS = [["Words", "🔤"], ["Sentences", "🧩"], ["Talk", "💬"]];
const CHECK_LEVEL = 15, BANK_LEVEL = 16, TENSE_LEVEL = 17, READ_LEVEL = 18;
// The extra sentences and conversations of modern-more.js, by lesson and part.
const extraPractice = Object.fromEntries(modernMore.trim().split(/^~/m).filter(Boolean).map((lesson) => {
  const [id, ...parts] = lesson.trim().split(/\n#(?:\n|$)/);
  return [id.trim(), parts.map((part) => {
    const extra = { more: [], talks: [] };
    part.trim().split("\n").forEach((line) => {
      const [he, en] = line.slice(2).split("|");
      if (line[0] === "S") extra.more.push([he, en]);
      else if (line[0] === "P") extra.talks.push({ people: [he, en], talk: [] });
      else extra.talks.at(-1).talk.push({ who: line[0], he, en });
    });
    return extra;
  })];
}));
const modernCourses = modernGradeIds.map((id, i) => {
  const units = readUnits(modernPlans[id]).map((unit, n) => {
    const extra = extraPractice[id]?.[n] || { more: [], talks: [] };
    return { ...unit, lines: [...unit.sentences, ...extra.more], talks: [{ people: unit.people, talk: unit.talk }, ...extra.talks] };
  });
  const levels = units.flatMap((unit) => STEPS.map(([step]) => ({ title: `${unit.title} · ${step}` })));
  levels.push({ title: "Final check" }, { title: "New words" });
  if (i >= 3) levels.push({ title: "Verbs in time" }, { title: "Without nekudos" });
  return { id: `modern-${id}`, modern: true, gradeIndex: i, title: gradeTitle(i), subtitle: units.map((unit) => unit.title).join(", "), icon: modernCities[i][4], tone: "blue", units, levels, makeLesson: (level) => makeModernLesson(i, level) };
});
let modernGrade = 0; // the grade whose page is open

/* What is open. Lessons go in order. The teacher can choose the grade to start from. */
function modernOpen(i) { return state.unlockAll || i <= state.modernStart || state.completed.includes(modernCourses[i - 1]?.id); }
function modernLevelOpen(course, level) { return state.unlockAll || level === 0 || level >= BANK_LEVEL || levelsDone(course).includes(level - 1) || state.completed.includes(course.id); }
const modernPassed = (course) => Array.from({ length: CHECK_LEVEL + 1 }, (_, i) => i).every((i) => levelsDone(course).includes(i));
const modernNext = (course) => Array.from({ length: CHECK_LEVEL + 1 }, (_, i) => i).find((i) => !levelsDone(course).includes(i)) ?? -1;
function modernCurrent() { return Math.max(0, modernCourses.findIndex((course, i) => i >= state.modernStart && !state.completed.includes(course.id))); }

/* ---------- The dictionary, which is loaded the first time the program is opened ---------- */
let dictionary = null; // { p spelling, v with nekudos, r how it sounds, k kind, g grade, m meanings, f other forms, t line of verbForms }
let dictionaryWaiting = [];
function loadDictionary(then = () => {}) {
  if (dictionary) { then(); return; }
  dictionaryWaiting.push(then);
  if (dictionaryWaiting.length > 1) return;
  const script = document.createElement("script");
  script.src = `dictionary.js?v=${APP_VERSION}`;
  script.onload = () => {
    dictionary = dictionaryText.split("\n").map((line) => {
      const [p, v, r, k, g, m, x] = line.split("|");
      const verb = k === "v" && /^\d+$/.test(x);
      return { p, v: v || (r ? "" : p), r, k, g: parseInt(g, 36), m, f: verb || !x ? [] : x.split(","), t: verb ? Number(x) : -1 };
    });
    addOwnWords();
    addZoharWords();
    const waiting = dictionaryWaiting;
    dictionaryWaiting = [];
    waiting.forEach((run) => run());
  };
  script.onerror = () => { dictionaryWaiting = []; showToast("The dictionary did not load. Check that dictionary.js is in the folder."); };
  document.head.append(script);
}
// Every word that the lesson plans and the college typing levels teach can be looked up too. "own" ones do not come up again as extra words.
function addOwnWords() {
  const known = new Set(dictionary.filter((entry) => !entry.m.startsWith("in Tanach")).flatMap((entry) => [entry.p, plainHebrew(entry.v), ...entry.f.map(plainHebrew)]));
  verbForms.split(/[\n,]/).forEach((form) => { if (form) { known.add(plainHebrew(form)); known.add(fullSpelling(form)); } });
  const add = (he, en, kind, sound, grade) => {
    const plain = everyday(he);
    if (known.has(plain) || known.has(plainHebrew(he))) return;
    known.add(plain);
    dictionary.push({ p: plain, v: plain === he ? "" : he, r: sound, k: { m: "n", f: "n", v: "v", a: "a" }[kind] || (he.includes(" ") ? "x" : "d"), g: grade, m: en, f: [], t: -1, own: true });
  };
  modernCourses.forEach((course, i) => course.units.forEach((unit) => unit.words.forEach(([he, en, , kind, sound]) => add(he, en, kind, sound, i))));
  collegeWords.forEach(([he, en]) => add(he, en, "m", "", COLLEGE));
}
// The words of zohar-words.js, which are only for looking up.
function addZoharWords() {
  zoharWords.split("\n").forEach((line) => { const [v, r, m] = line.split("|"); dictionary.push({ p: plainHebrew(v), v, r, k: "z", g: COLLEGE, m, f: [], t: -1, own: true }); });
}
let verbLines = null;
function verbTable(entry) {
  verbLines ||= verbForms.split("\n");
  const forms = verbLines[entry.t].split(",");
  return Object.fromEntries(verbSlots.map((slot, i) => [slot, forms[i]]));
}
// A dictionary word the way the lessons use words: Hebrew, meaning, (no source), kind, how it sounds, picture.
const shortMeaning = (entry) => entry.m.split("; ")[0];
const lessonWord = (entry) => [entry.v && !entry.v.includes("/") ? entry.v : entry.p, shortMeaning(entry), "", entry.k, entry.r, ""];
// Words that can be looked up but do not belong in a lesson for children.
const harsh = /\b(kill|die|dead|death|shoot|shot|stab|strangle|drown|hang|bomb|gun|rifle|weapon|blood|wound|hate|curse|cursed|poison|slaughter|burn alive|beat|torment|abuse|assault|attack|rob|robbery|explode|explosion|coffin|grave|hostage|drunk|beer|smoke|cigarette|gamble|casino|idiot|stupid|fool|imbecile|dying|robber|robbed|died|murder|corpse)(s|d|ed|er|ers|ing|ly)?\b/i;
const dictionaryShare = (grade) => dictionary.filter((entry) => entry.g === grade && !entry.own && !entry.m.startsWith("in Tanach") && !harsh.test(entry.m) && shortMeaning(entry).split(" ").length <= 5);
// The next words of a grade’s share. All of them come up before any comes back.
function nextDictionaryWords(grade, count) {
  const share = dictionaryShare(grade);
  let seen = new Set(state.dictionarySeen[grade] || []);
  const ready = () => share.map((_, i) => i).filter((i) => !seen.has(i) && allowedWord(lessonWord(share[i])));
  if (ready().length < count) seen = new Set();
  const picked = [];
  for (const i of shuffled(ready().slice(0, 60))) { // The more common ones first, in a different order each time.
    if (picked.length === count) break;
    const word = lessonWord(share[i]);
    if (picked.some((other) => plainHebrew(other[0]) === plainHebrew(word[0]) || tooClose(other[1], word[1]))) continue;
    picked.push(word);
    seen.add(i);
  }
  state.dictionarySeen = { ...state.dictionarySeen, [grade]: [...seen] };
  return picked;
}

/* ---------- Hearing the words ---------- */
// The device's own Hebrew voice reads the words. Devices without one do not show the sound buttons.
let hebrewVoice = null;
// A computer can have more than one Hebrew voice. The ones that sound like a person come first.
const voiceRank = (voice) => (/natural|online|neural|premium|enhanced/i.test(voice.name) ? 0 : /google|siri|carmit/i.test(voice.name) ? 1 : 2);
function findVoice() { hebrewVoice = (window.speechSynthesis?.getVoices() || []).filter((voice) => /^(he|iw)\b/i.test(voice.lang)).sort((a, b) => voiceRank(a) - voiceRank(b))[0] || null; }
if (window.speechSynthesis) { findVoice(); speechSynthesis.addEventListener?.("voiceschanged", findVoice); }
// What the voice is given to read. Some voices stop at the dot inside a letter and say דָּנִי as “de-ani,” so they get the everyday
// spelling, without nekudos. Only a word that can be read in two ways (שֶׁלְּךָ and שֶׁלָּךְ) keeps them, without those dots.
let twoReadings = null;
const noDots = (word) => word.replace(/([גדזטילמנסצקרשת][\u05b0-\u05bb\u05c1\u05c2]*)\u05bc/g, "$1");
function findTwoReadings() {
  const forms = new Map();
  const add = (word) => { const key = everyday(word); forms.set(key, (forms.get(key) || new Set()).add(word.replace(/\u05bc/g, ""))); };
  modernCourses.flatMap((course) => course.units).forEach((unit) => [...unit.words.map((word) => word[0]), ...linesOf([unit]).map(([he]) => he)].forEach((text) => (text.match(/[\u05d0-\u05ea][\u0591-\u05c7\u05d0-\u05ea]*/g) || []).forEach(add)));
  return new Set([...forms].filter(([, all]) => all.size > 1).map(([key]) => key));
}
function spoken(text) {
  twoReadings ||= findTwoReadings();
  return text.normalize("NFC").replace(/[\u05d0-\u05ea][\u0591-\u05c7\u05d0-\u05ea]*/g, (word) => (twoReadings.has(everyday(word)) && !/[בכפ][\u05b0-\u05bb]*\u05bc/.test(word) ? noDots(word) : everyday(word)));
}
function say(text) {
  if (!hebrewVoice) return;
  speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(spoken(text));
  speech.voice = hebrewVoice;
  speech.lang = hebrewVoice.lang;
  speech.rate = activeCourse?.gradeIndex < 6 ? .75 : .9;
  speechSynthesis.speak(speech);
}
const sayButton = (text) => (hebrewVoice ? `<button class="say-button" data-say="${escapeText(text)}" aria-label="Hear it"></button>` : "");

/* ---------- Making the lessons ---------- */
// The bank of a grade: the words of its units so far, and of the grade before it.
function gradeWords(grade, unit = 4) {
  const before = grade ? modernCourses[grade - 1].units.flatMap((item) => item.words) : [];
  return [...before, ...modernCourses[grade].units.slice(0, unit + 1).flatMap((item) => item.words)];
}
const heLine = (text) => `<span class="phrase-term">${text}</span>`;
const tokensOf = (text) => text.replace(/[.,!?“”:;]/g, "").split(" ").filter(Boolean);
const unlike = (lines, line, count) => {
  const picked = [];
  for (const other of shuffled(lines)) if (picked.length < count && other[0] !== line[0] && other[1] !== line[1] && !tooClose(other[1], line[1]) && picked.every((item) => item[1] !== other[1] && item[0] !== other[0])) picked.push(other);
  return picked;
};
const linesOf = (units) => units.flatMap((unit) => [...unit.lines, ...unit.talks.flatMap(({ talk }) => talk.map(({ he, en }) => [he, en]))]);
// Takes the next things from a list, in turns: the ones not used yet come first, then the ones used longest ago. The key names the list.
// The first "ahead" things of the list go before the rest of the new ones.
function nextTurn(key, list, count, ahead = 0) {
  const used = state.linesSeen[key] || [];
  const order = shuffled(list.map((_, i) => i)).sort((a, b) => used.indexOf(a) - used.indexOf(b) || (b < ahead) - (a < ahead));
  const picked = order.slice(0, count);
  state.linesSeen = { ...state.linesSeen, [key]: [...used.filter((i) => !picked.includes(i)), ...picked] };
  return picked.map((i) => list[i]);
}
const sentenceNote = ([he, en]) => `${hebrewKey(he)} ${en}`;
const sentenceTypes = {
  choice(line, pool) { return { cue: "Multiple choice", prompt: "What does this mean?", term: heLine(line[0]), options: [line, ...unlike(pool, line, 3)].map((item) => item[1]), note: sentenceNote(line) }; },
  find(line, pool) { return { cue: "Find the sentence", prompt: `How do you say “${line[1]}”?`, term: "", options: [line, ...unlike(pool, line, 3)].map((item) => item[0]), letters: true, small: true, note: sentenceNote(line) }; },
  phrase(line, pool) {
    const words = tokensOf(line[0]);
    const spots = words.map((_, i) => i).filter((i) => clusters(words[i]).length >= 3);
    const blank = shuffled(spots.length ? spots : [0])[0];
    const others = [...new Set(pool.flatMap((item) => tokensOf(item[0])))].filter((word) => clusters(word).length >= 3 && !words.includes(word) && plainHebrew(word).replace(/^[הובלמש]/, "") !== plainHebrew(words[blank]).replace(/^[הובלמש]/, ""));
    return { cue: "Fill in the word", prompt: `Finish the sentence: “${line[1]}”`, term: heLine(words.map((word, i) => (i === blank ? `<span class="game-blank wide" aria-label="missing word"></span>` : word)).join(" ")), options: [words[blank], ...shuffled(others).slice(0, 3)], letters: true, note: sentenceNote(line) };
  },
  order(line) {
    const tiles = tokensOf(line[0]);
    let mixed = shuffled(tiles);
    for (let i = 0; i < 20 && mixed.join() === tiles.join(); i += 1) mixed = shuffled(tiles);
    return { kind: "build", wide: true, cue: "Put it in order", prompt: `Build the sentence: “${line[1]}”`, term: "", options: [], answer: tiles.join(""), answerText: tiles.join(" "), tiles: mixed, note: sentenceNote(line) };
  }
};
function sortWords(words) {
  const have = (kinds) => shuffled(words.filter((word) => kinds.includes(word[3])));
  const [he, she, does, tells] = [have("m"), have("f"), have("v"), have("a")];
  const plans = [];
  if (he.length >= 2 && she.length >= 2) plans.push({ groups: ["Masculine", "Feminine"], prompt: "Is the word masculine or feminine?", sets: [he, she] });
  if (does.length >= 2 && he.length >= 2) plans.push({ groups: ["Action", "Naming word"], prompt: "Is it an action, or the name of something?", sets: [does, he] });
  if (tells.length >= 2 && he.length >= 2) plans.push({ groups: ["Describing", "Naming word"], prompt: "Does it describe, or name something?", sets: [tells, he] });
  if (!plans.length) return null;
  const { groups, prompt, sets } = shuffled(plans)[0];
  const picked = shuffled([...sets[0].slice(0, 2).map((word) => [word, 0]), ...sets[1].slice(0, 2).map((word) => [word, 1])]);
  return { kind: "sort", cue: "Sorting", prompt, term: "", options: [], groups, items: picked.map(([word, group]) => ({ word: word[0], group })), note: picked.map(([word, group]) => `${hebrewKey(word[0])} ${meaningOf(word)} (${groups[group].toLowerCase()})`).join(" · ") };
}
function oddWord(words) {
  const sets = { naming: words.filter((word) => "mfn".includes(word[3])), action: words.filter((word) => word[3] === "v"), describing: words.filter((word) => word[3] === "a") };
  const big = shuffled(Object.keys(sets).filter((key) => sets[key].length >= 3))[0];
  const other = shuffled(Object.keys(sets).filter((key) => key !== big && sets[key].length))[0];
  if (!big || !other) return null;
  const [odd] = shuffled(sets[other]);
  const same = shuffled(sets[big]).filter((word, i, all) => word[0] !== odd[0] && all.findIndex((other) => other[0] === word[0]) === i).slice(0, 3);
  if (same.length < 3) return null;
  return { cue: "Odd one out", prompt: `Three of these are ${big} words. Which one is not?`, term: "", options: [odd, ...same].map((word) => word[0]), letters: true, note: pairNote([odd, ...same]) };
}
const listenTo = (word, deal) => ({ cue: "Listen and choose", prompt: "Listen. What did you hear?", term: `<button class="say-button big" data-say="${escapeText(word[0])}" aria-label="Hear it"></button>`, options: [word, ...deal.others([word], 3)].map((item) => item[0]), letters: true, note: wordNote(word), hear: word[0] });
const passive = (kind, more) => ({ kind, passive: true, options: [], term: "", note: "", correct: 0, ...more });

// The kinds of questions on words, by grade: the youngest do not spell or type.
const kindsForGrade = (grade) => (grade === 0 ? ["choice", "find", "match", "truth"] : grade < 3 ? ["choice", "find", "match", "truth", "swap", "build", "fill"] : Object.keys(wordTypes));
function wordQuestions(words, pool, grade, count) {
  const deal = dealWords(words, [], pool, []);
  // When no word of the set fits a type (all too short to build, say), that question is multiple choice.
  const works = (question) => (question.items ? question.items.length >= (question.kind === "swap" ? 4 : 3) && question.items.every(Boolean) : question.kind || (question.options.length >= 2 && question.options.every(Boolean)));
  const made = planTypes(kindsForGrade(grade), count).map((type) => {
    let question = null;
    try { question = wordTypes[type](deal); } catch { /* no word fits */ }
    return { correct: 0, ...(question && works(question) ? question : wordTypes.choice(deal)) };
  });
  if (hebrewVoice && typeOn("listen")) made.splice(Math.min(2, made.length), made.length > 6 ? 1 : 0, { correct: 0, ...listenTo(deal.take(1)[0], deal) });
  return made;
}
function makeModernLesson(grade, level) {
  const { units } = modernCourses[grade];
  if (level === BANK_LEVEL) return bankLesson(grade);
  if (level === TENSE_LEVEL) return tenseLesson(grade);
  if (level === READ_LEVEL) return readingLesson(grade);
  if (level === CHECK_LEVEL) return checkLesson(grade);
  const n = Math.floor(level / 3), unit = units[n], bank = gradeWords(grade, n);
  if (level % 3 === 0) return wordsLesson(grade, unit, bank);
  if (level % 3 === 1) return sentencesLesson(grade, unit, n, bank);
  return talkLesson(grade, unit, n);
}
function wordsLesson(grade, unit, bank) {
  const words = unit.words.filter(allowedWord), half = Math.ceil(words.length / 2);
  const extra = nextDictionaryWords(grade, 5);
  const pool = [...bank, ...dictionaryShare(grade).slice(0, 200).map(lessonWord)].filter(allowedWord);
  // Each group of words is also met inside a sentence of the part.
  // Three sentences are shown under the words, and another one is asked about.
  const met = new Set(), allLines = linesOf(modernCourses[grade].units);
  const inside = (group) => {
    const parts = group.map((word) => plainHebrew(word[0]));
    const lines = shuffled(unit.lines.filter(([he]) => !met.has(he) && tokensOf(he).length >= 2 && ` ${tokensOf(plainHebrew(he)).join(" ")} `.split(" ").some((token) => token && parts.some((part) => token === part || token.slice(1) === part))));
    const [asked] = lines.filter(([he]) => tokensOf(he).length >= 3), shown = lines.filter((line) => line !== asked).slice(0, 3);
    [asked, ...shown].forEach((line) => line && met.add(line[0]));
    return { shown, asked: asked && typeOn("phrase") ? [lineQuestion("phrase", asked, allLines)] : [] };
  };
  const one = words.slice(0, half), two = words.slice(half), inOne = inside(one), inTwo = inside(two);
  return [
    passive("meet", { cue: "New words", prompt: unit.title, words: one, lines: inOne.shown }), ...wordQuestions(one, pool, grade, 4), ...inOne.asked,
    passive("meet", { cue: "More new words", prompt: unit.title, words: two, lines: inTwo.shown }), ...wordQuestions(two, pool, grade, 4), ...inTwo.asked,
    passive("meet", { cue: "From the dictionary", prompt: "Five extra words", words: extra }), ...wordQuestions(extra, pool, grade, 4)
  ];
}
// A question about a line. When its type is off, or the line is too short to put in order, it is another type.
function lineQuestion(type, line, pool) {
  const use = typeOn(type) && (type !== "order" || (tokensOf(line[0]).length >= 3 && tokensOf(line[0]).length <= 8)) ? type : ["find", "phrase", "choice"].filter((other) => other !== type).find(typeOn) || "choice";
  return { correct: 0, ...sentenceTypes[use](line, pool) };
}
// Ten sentences, in two groups. Each one is read once and asked about once, and the next time other ones come first.
function sentencesLesson(grade, unit, n, bank) {
  const pool = linesOf([...modernCourses[grade].units, ...(grade ? modernCourses[grade - 1].units : [])]);
  const known = new Set(), fresh = ([he]) => { const plain = tokensOf(plainHebrew(he)).join(" "); return !known.has(plain) && known.add(plain); };
  const own = unit.lines.filter(fresh), spoken = linesOf([{ lines: [], talks: unit.talks }]).filter(([he]) => tokensOf(he).length >= 3 && tokensOf(he).length <= 8).filter(fresh);
  const lines = nextTurn(`s-${grade}-${n}`, [...own, ...spoken], 10, own.length), first = lines.slice(0, 5), second = lines.slice(5);
  const kinds = shuffled(["choice", "phrase", "order", "find", "phrase"]), again = shuffled(["order", "choice", "phrase", "order", "find"]);
  const ask = (group, types) => shuffled(group).map((line, i) => lineQuestion(types[i], line, pool));
  const sort = typeOn("sort") && grade > 0 ? sortWords(shuffled(bank).slice(0, 24)) : null, odd = typeOn("odd") ? oddWord(shuffled(bank).slice(0, 20)) : null;
  return [
    passive("learn", { cue: "How it works", prompt: unit.point, explain: unit.explain, lines: first }), ...ask(first, kinds), ...(sort ? [{ correct: 0, ...sort }] : []),
    passive("learn", { cue: "More sentences", prompt: unit.title, explain: "Read each one out loud. What does it say?", lines: second }), ...ask(second, again), ...(odd ? [{ correct: 0, ...odd }] : [])
  ];
}
// One conversation: the learner's replies, and then two of the other person's lines.
function talkRound({ people, talk }, id, grade, pool, once) {
  const replies = talkQuestions(people, talk, id, grade, pool);
  talk.filter(({ who }) => who === "B").forEach(({ he }) => once([he]));
  const rest = shuffled(talk.filter(({ who }) => who === "A").map(({ he, en }) => [he, en])).filter(once).slice(0, 2);
  const kinds = shuffled(["choice", "phrase", "order", "find"]);
  return [...replies, ...rest.map((line, i) => lineQuestion(kinds[i], line, pool))];
}
// Two of the part's three conversations, where the learner is the second person (modern-talks.js). After each one, two of the other person's
// lines are asked about, and at the end come sentences from the part before.
function talkLesson(grade, unit, n) {
  const { units } = modernCourses[grade];
  const pool = linesOf([...units, ...(grade ? modernCourses[grade - 1].units : [])]);
  const talks = nextTurn(`t-${grade}-${n}`, unit.talks, 2), asked = new Set();
  const once = ([he]) => { const plain = tokensOf(plainHebrew(he)).join(" "); return !asked.has(plain) && asked.add(plain); };
  const rounds = talks.map((item) => talkRound(item, `${grade}.${n}.${unit.talks.indexOf(item)}`, grade, pool, once));
  const before = n ? [grade, n - 1] : grade ? [grade - 1, 4] : [grade, n];
  const review = nextTurn(`r-${grade}-${n}`, modernCourses[before[0]].units[before[1]].lines, 3).filter(once).map((line, i) => lineQuestion(["find", "order", "choice"][i], line, pool));
  return [...rounds.flat(), ...review];
}
function checkLesson(grade) {
  const { units } = modernCourses[grade];
  const words = units.flatMap((unit) => unit.words).filter(allowedWord), pool = linesOf(units);
  const lines = nextTurn(`c-${grade}`, units.flatMap((unit) => unit.lines), 10);
  const asked = ["choice", "phrase", "order", "find", "phrase", "order", "choice", "find", "order", "phrase"].map((type, i) => lineQuestion(type, lines[i], pool));
  return shuffled([...wordQuestions(words, gradeWords(grade).filter(allowedWord), grade, 8), ...asked]);
}
function bankLesson(grade) {
  const words = nextDictionaryWords(grade, 10);
  const pool = shuffled(dictionaryShare(grade)).slice(0, 300).map(lessonWord).filter(allowedWord);
  return [passive("meet", { cue: "New words", prompt: "From the dictionary", words: words.slice(0, 5) }), ...wordQuestions(words.slice(0, 5), pool, grade, 4), passive("meet", { cue: "New words", prompt: "Five more", words: words.slice(5) }), ...wordQuestions(words.slice(5), pool, grade, 4), ...wordQuestions(words, pool, grade, 4)];
}

/* ---------- Verbs in time: past, present, future ---------- */
const verbPeople = {
  PST1S: ["אֲנִי", "I"], PST2SM: ["אַתָּה", "you"], PST2SF: ["אַתְּ", "you, feminine"], PST3SM: ["הוּא", "he"], PST3SF: ["הִיא", "she"], PST1P: ["אֲנַחְנוּ", "we"], PST2PM: ["אַתֶּם", "you, plural"], PST2PF: ["אַתֶּן", "you, feminine plural"], PST3P: ["הֵם", "they"],
  PRSSM: ["הוּא", "he"], PRSSF: ["הִיא", "she"], PRSPM: ["הֵם", "they"], PRSPF: ["הֵן", "they, feminine"],
  FUT1S: ["אֲנִי", "I"], FUT2SM: ["אַתָּה", "you"], FUT2SF: ["אַתְּ", "you, feminine"], FUT3SM: ["הוּא", "he"], FUT3SF: ["הִיא", "she"], FUT1P: ["אֲנַחְנוּ", "we"], FUT2PM: ["אַתֶּם", "you, plural"], FUT3PM: ["הֵם", "they"],
  IMPSM: ["אַתָּה", "you"], IMPSF: ["אַתְּ", "you, feminine"], IMPPM: ["אַתֶּם", "you, plural"]
};
const tenseNames = { PST: "Past", PRS: "Present", FUT: "Future", IMP: "Command" };
const tensesFor = (grade) => (grade < 5 ? ["PRS"] : grade < 7 ? ["PRS", "PST"] : grade < 9 ? ["PRS", "PST", "FUT"] : ["PRS", "PST", "FUT", "IMP"]);
const slotsOf = (table, tense) => Object.keys(verbPeople).filter((slot) => slot.startsWith(tense) && table[slot]);
function nextVerbs(grade, count) {
  const all = dictionary.map((entry, i) => [entry, i]).filter(([entry]) => entry.t >= 0 && entry.g <= grade && entry.v && !harsh.test(entry.m) && allowedWord(lessonWord(entry)));
  const seen = state.verbSeen || [];
  let fresh = all.filter(([, i]) => !seen.includes(i));
  if (fresh.length < count) { state.verbSeen = []; fresh = all; }
  const picked = shuffled(fresh.slice(0, 40)).slice(0, count);
  state.verbSeen = [...(state.verbSeen || []), ...picked.map(([, i]) => i)];
  return picked.map(([entry]) => entry);
}
function tenseLesson(grade) {
  const tenses = tensesFor(grade), verbs = nextVerbs(grade, 5), made = [];
  verbs.forEach((verb, n) => {
    const table = verbTable(verb), about = `${hebrewKey(verb.v)} ${shortMeaning(verb)}`;
    const tense = tenses[n % tenses.length], slots = slotsOf(table, tense);
    const formNote = (slot) => `${hebrewKey(`${slot.startsWith("IMP") ? "" : `${verbPeople[slot][0]} `}${table[slot]}`)} ${verbPeople[slot][1]}, ${tenseNames[slot.slice(0, 3)].toLowerCase()} · ${about}`;
    // Which form goes with this person?
    const slot = shuffled(slots)[0];
    if (slot) {
      const others = [...new Set(slots.map((item) => table[item]))].filter((form) => form !== table[slot]);
      if (others.length >= 2) made.push({ cue: "Choose the form", prompt: `${tenseNames[tense]}: which one goes with ${verbPeople[slot][0]} (${verbPeople[slot][1]})? <small>${shortMeaning(verb)}</small>`, term: verb.v, options: [table[slot], ...shuffled(others).slice(0, 3)], letters: true, note: formNote(slot) });
    }
    // Match the people to the forms.
    if (n % 2 === 0 && typeOn("match")) {
      const pairs = [];
      shuffled(slots).forEach((item) => { if (pairs.length < 4 && pairs.every((other) => table[other] !== table[item] && verbPeople[other][1] !== verbPeople[item][1])) pairs.push(item); });
      if (pairs.length >= 3) made.push({ kind: "match", cue: "Matching", prompt: `${tenseNames[tense]} of “${shortMeaning(verb)}”: match the person to the form.`, term: "", options: [], items: pairs.map((item) => ({ word: table[item], answer: `<b lang="he" dir="rtl">${verbPeople[item][0]}</b> ${verbPeople[item][1]}` })), left: shuffled(pairs.map((_, i) => i)), right: shuffled(pairs.map((_, i) => i)), note: pairs.map(formNote).slice(0, 2).join("<br>") });
    }
    // Which time is it?
    if (tenses.length > 1) {
      const clear = Object.keys(verbPeople).filter((item) => table[item] && tenses.includes(item.slice(0, 3)) && item.slice(0, 3) !== "IMP" && !Object.keys(verbPeople).some((other) => other.slice(0, 3) !== item.slice(0, 3) && table[other] === table[item]));
      const item = shuffled(clear)[0], names = tenses.filter((name) => name !== "IMP");
      if (item && n % 2 === 1) made.push({ cue: "Past, present or future?", prompt: `When does it happen? <small>${shortMeaning(verb)}</small>`, term: table[item], options: [item.slice(0, 3), ...names.filter((name) => name !== item.slice(0, 3))].map((name) => tenseNames[name]), note: formNote(item) });
      if (typeOn("sort") && n === 2) {
        const picked = shuffled(names.slice(-2).flatMap((name, group) => shuffled(clear.filter((other) => other.startsWith(name))).slice(0, 2).map((other) => [other, group])));
        if (picked.length === 4) made.push({ kind: "sort", cue: "Sorting", prompt: `“${shortMeaning(verb)}”: put each form in its time.`, term: "", options: [], groups: names.slice(-2).map((name) => tenseNames[name]), items: picked.map(([other, group]) => ({ word: table[other], group })), note: picked.map(([other]) => formNote(other)).slice(0, 2).join("<br>") });
      }
    }
    const spell = shuffled(slots.filter((item) => canBuild([table[item]])))[0];
    if (spell && typeOn("build") && n % 2) made.push({ kind: "build", cue: "Build the word", prompt: `${tenseNames[tense]}, ${verbPeople[spell][0]} (${verbPeople[spell][1]}): build the form.`, term: `${verb.v} ${english(shortMeaning(verb))}`, options: [], answer: clusters(table[spell]).join(""), tiles: shuffled(clusters(table[spell])), note: formNote(spell) });
  });
  return [passive("tenses", { cue: "How it works", prompt: `${tenseNames[tenses[tenses.length - 1]]}: ${shortMeaning(verbs[0])}`, entry: verbs[0], tenses }), ...made.map((question) => ({ correct: 0, ...question }))];
}
function tenseTable(entry, tenses) {
  const table = verbTable(entry);
  return `<div class="tense-tables">${tenses.map((tense) => `<table><caption>${tenseNames[tense]}</caption>${slotsOf(table, tense).map((slot) => `<tr><td>${verbPeople[slot][1]}</td><td lang="he" dir="rtl"><span>${tense === "IMP" ? "" : verbPeople[slot][0]}</span> <b>${table[slot]}</b></td></tr>`).join("")}</table>`).join("")}</div>`;
}

/* ---------- The boards of the new kinds: reading, listening and speaking ---------- */
const wordCardModern = (word) => `<li>${word[5] ? `<span class="meet-picture" aria-hidden="true">${word[5]}</span>` : ""}<b lang="he" dir="rtl">${word[0]}</b>${word[4] ? `<i>${word[4]}</i>` : ""}<span>${meaningOf(word)}</span>${sayButton(word[0])}</li>`;
// Gives the conversation, or the text of a lesson without nekudos, the room that the answers leave. When it is longer than that, it slides up and down, and opens at the last line.
function fitTalk() {
  const chat = document.querySelector(".fit-box");
  if (!chat) return;
  chat.style.maxHeight = "";
  const bottom = (selector) => [...document.querySelectorAll(selector)].pop()?.getBoundingClientRect().bottom ?? 0;
  const bar = document.querySelector(".answer-bar"), pinned = getComputedStyle(bar).position === "fixed";
  const top = chat.getBoundingClientRect().top + window.scrollY, tall = chat.offsetHeight;
  const room = pinned && answered ? bar.getBoundingClientRect().top - top - 90 : pinned ? tall - (bottom(".game-tile, .answer-option") + window.scrollY - bar.getBoundingClientRect().top + 8) : tall - (bottom(".check-button") + window.scrollY - window.innerHeight + 14);
  if (room < tall) chat.style.maxHeight = `${Math.max(pinned ? 130 : 230, room)}px`;
  const now = chat.querySelector(".gap.now, .filled.now");
  chat.scrollTop = chat.matches(".talk") ? chat.scrollHeight : now ? now.offsetTop - chat.offsetTop - chat.clientHeight / 2 : 0;
  chat.classList.toggle("cut", chat.matches(".talk") && chat.scrollHeight > chat.clientHeight + 4);
}
window.addEventListener("resize", fitTalk);
function modernBoard(question) {
  const lineList = (lines) => `<ul class="learn-lines">${lines.map(([he, en]) => `<li><b lang="he" dir="rtl">${he}</b><span>${en}</span>${sayButton(he)}</li>`).join("")}</ul>`;
  if (question.kind === "meet") return `<ul class="meet">${question.words.map(wordCardModern).join("")}</ul>${question.lines?.length ? `<h4 class="meet-lines">In a sentence</h4>${lineList(question.lines)}` : ""}`;
  if (question.kind === "learn") return `<p class="learn-text">${question.explain}</p><ul class="learn-lines">${question.lines.map(([he, en]) => `<li><b lang="he" dir="rtl">${he}</b><span>${en}</span>${sayButton(he)}</li>`).join("")}</ul>`;
  if (question.kind === "tenses") return tenseTable(question.entry, question.tenses);
  return "";
}
const passiveReady = () => true;

/* ---------- Pages ---------- */
function applySide() {
  document.body.dataset.side = isModernSide() ? "modern" : "lashon";
  const names = { home: ["🗺️", "Map"], history: ["⌨️", "Typing", "typing"], words: ["📖", "Dictionary", "dictionary"], progress: ["📋", "Lesson plans", "plans"] };
  document.querySelectorAll(".nav-item[data-view]").forEach((item) => {
    item.dataset.own ||= item.dataset.view;
    item.dataset.ownInner ||= item.innerHTML;
    const change = isModernSide() && names[item.dataset.own];
    item.dataset.view = change?.[2] || item.dataset.own;
    item.innerHTML = change ? `<span class="nav-icon">${change[0]}</span>${item.closest(".mobile-nav") ? `<span>${change[1] === "Lesson plans" ? "Plans" : change[1]}</span>` : change[1]}` : item.dataset.ownInner;
  });
  if (isModernSide()) loadDictionary(() => { if (["dictionary", "typing"].includes(activeView)) render(); });
}
function renderModernHome() {
  document.getElementById("app-view").className = "view-wrap modern-home";
  const now = modernCurrent();
  const route = modernCities.slice(0, COLLEGE).map(([, , x, y]) => `${x} ${y}`);
  const curve = route.slice(1).reduce((path, point, i) => {
    const [x0, y0] = route[i].split(" ").map(Number), [x1, y1] = point.split(" ").map(Number);
    return `${path} C${x0} ${(y0 + y1) / 2} ${x1} ${(y0 + y1) / 2} ${x1} ${y1}`;
  }, `M${route[0]}`);
  return `<section class="modern-head"><div><p class="eyebrow">MODERN HEBREW · עִבְרִית</p><h1>Speak your way through Israel</h1><p>Every lesson is a city. Learn the words, build sentences, talk, and travel on.</p></div><button class="check-button" data-modern-grade="${now}">${levelsDone(modernCourses[now]).length ? "Keep going" : "Start"}: ${gradeTitle(now)}</button></section>${talksCard()}
    <div class="land-map"><div class="land-sheet">
      <img src="israel-map.png" width="${MAP_SIZE[0]}" height="${MAP_SIZE[1]}" alt="Illustrated map of Israel" onload="centerMap(this)" />
      <svg viewBox="0 0 ${MAP_SIZE.join(" ")}" aria-hidden="true"><path d="${curve}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/><path d="${curve}" fill="none" stroke="#155a80" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/></svg>
      ${modernCities.slice(0, COLLEGE).map(([name, he, x, y], i) => {
        const course = modernCourses[i], open = modernOpen(i), done = state.completed.includes(course.id), count = levelsDone(course).filter((level) => level <= CHECK_LEVEL).length;
        return `<div class="city ${done ? "done" : open ? "open" : "locked"} ${i === now ? "now" : ""} ${nameOnLeft.includes(name) ? "left" : ""}" style="left:${(x / MAP_SIZE[0]) * 100}%;top:${(y / MAP_SIZE[1]) * 100}%"><button class="city-node" data-modern-grade="${i}" aria-label="${gradeTitle(i)}, ${name}${done ? ", finished" : open ? `, ${count} of ${CHECK_LEVEL + 1} steps` : ", locked"}">${i === now ? ayilHead("") : i + 1}</button><div class="city-label"><span lang="he" dir="rtl">${he}</span><small>${gradeTitle(i)}${done ? " ★" : open ? "" : " 🔒"}</small></div></div>`;
      }).join("")}
    </div></div>${collegeCard()}`;
}
// On a screen of a middle size the map is wider than the page, so it opens on the country and slides sideways. On a phone it is already cropped to the country.
function centerMap(picture) {
  const frame = picture.closest(".land-map"), sheet = picture.parentElement;
  if (!onPhone() && sheet.offsetWidth > frame.clientWidth) frame.scrollLeft = sheet.offsetWidth * .33;
}
function collegeCard() {
  const course = modernCourses[COLLEGE], open = modernOpen(COLLEGE), done = state.completed.includes(course.id), count = levelsDone(course).filter((level) => level <= CHECK_LEVEL).length;
  return `<button class="simple-card college-card ${open ? "" : "locked"}" data-modern-grade="${COLLEGE}"><span aria-hidden="true">${open ? "🎓" : "🔒"}</span><span><strong>${gradeTitle(COLLEGE)}: College</strong><small>${done ? "Finished ★" : open ? `${count} of ${CHECK_LEVEL + 1} steps` : `Opens after ${gradeTitle(COLLEGE - 1)}`}</small></span><b lang="he" dir="rtl">${modernCities[COLLEGE][1]}</b></button>`;
}
// One picture for each part, by lesson.
const topicPictures = ["👋 🏡 🎨 🔢 🐾", "✏️ 👂 🍎 🏠 😊", "📅 ⛅ 🧥 ⚽ 🕯️", "🌅 ⏰ 🏘️ 🤝 🛒", "🎸 🏙️ 🚌 🩺 🏫", "🕰️ 🥾 📜 ✉️ 🍽️", "☎️ 🧹 🏃 🌲 🧳", "🗓️ 💻 🏷️ 💙 🎉", "💭 🏛️ 🛠️ 💰 ⚖️", "📰 ♻️ 🥗 💡 🧁", "✈️ 🔑 🤲 📝 🔀", "🗣️ 📚 💎 💼 🔬", "🏦 🎓 🧭 🎤 🌟", "🎓 🧠 📊 📈 ✒️"].map((line) => line.split(" "));
// Where a lesson is on the owner's map, as a part of its width and height. College is in Jerusalem.
const cityPlace = (i) => { const [, , x, y] = modernCities[i === COLLEGE ? 8 : i]; return `--fx:${(x / MAP_SIZE[0]).toFixed(4)};--fy:${(y / MAP_SIZE[1]).toFixed(4)}`; };
function renderModernGrade() {
  document.getElementById("app-view").className = "view-wrap modern-grade";
  const course = modernCourses[modernGrade], next = modernNext(course), [name, he] = modernCities[modernGrade], after = modernCities[modernGrade + 1];
  const finished = levelsDone(course), count = finished.filter((level) => level <= CHECK_LEVEL).length, all = CHECK_LEVEL + 1;
  const stop = (level, label, picture) => {
    const done = finished.includes(level), open = modernLevelOpen(course, level), now = level === next;
    return `<div class="stop ${done ? "done" : open ? "open" : "locked"} ${now ? "now" : ""}"><button class="step ${open ? "forest" : ""} ${done ? "done" : open ? "open" : "locked"} ${now ? "now" : ""}" ${open ? `data-start="${course.id}" data-level="${level}"` : "disabled"} aria-label="${label}${done ? ", done" : open ? "" : ", locked"}"><span aria-hidden="true">${picture}</span></button><b>${label}</b><small>${done ? "Done ★" : now ? "Start here" : open ? "Open" : "🔒 Locked"}</small></div>`;
  };
  // Everything done: on to the next city, or new words when there is none.
  const stepName = next === CHECK_LEVEL ? "Final check" : next >= 0 ? `${course.units[Math.floor(next / 3)].title}, ${STEPS[next % 3][0]}` : "";
  const goOn = next >= 0 ? `<button class="check-button" data-start="${course.id}" data-level="${next}">${count ? "Keep going" : "Start"}: ${stepName}</button>` : after ? `<button class="check-button" data-modern-grade="${modernGrade + 1}">On to ${gradeTitle(modernGrade + 1)}</button>` : `<button class="check-button" data-start="${course.id}" data-level="${BANK_LEVEL}">New words</button>`;
  const trail = `<svg class="trail-line" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><path d="M100 36C170 36 230 66 300 66S430 36 500 36"/><path d="M100 36C170 36 230 66 300 66S430 36 500 36"/></svg>`;
  return `<section class="city-hero" style="${cityPlace(modernGrade)}"><div class="hero-land" aria-hidden="true"><i>${ayilHead("")}</i></div>
      <div class="hero-words"><p>${name}</p><h2><b lang="he" dir="rtl">${he}</b> ${gradeTitle(modernGrade)}</h2>
        <div class="hero-bar" role="img" aria-label="${count} of ${all} steps done"><i style="width:${(count / all) * 100}%"></i></div><small>${count} of ${all} steps</small>
        <div class="hero-buttons">${goOn}<button class="check-button quiet" data-view="home">Map</button></div></div></section>
    ${course.units.map((unit, n) => {
      const stars = [0, 1, 2].map((step) => (finished.includes(n * 3 + step) ? "★" : "☆")).join("");
      return `<section class="part-card tint-${n}"><header><span class="part-picture" aria-hidden="true">${topicPictures[modernGrade][n]}</span><div><span class="part-ribbon">Part ${n + 1} <em aria-hidden="true">${stars}</em></span><h3>${unit.title} <b lang="he" dir="rtl">${unit.he}</b></h3><p>${unit.goal}</p></div><button class="teacher-button" data-plan="${modernGrade}-${n}">Lesson plan</button></header>
        <ul class="part-words" dir="rtl" lang="he" aria-label="Some of the words">${unit.words.filter(allowedWord).slice(0, 5).map((word) => `<li>${word[5] ? `<span aria-hidden="true">${word[5]}</span> ` : ""}${word[0]}</li>`).join("")}</ul>
        <div class="trail">${trail}${stop(n * 3, "Words", `<b lang="he">אב</b>`)}${stop(n * 3 + 1, "Sentences", "🧩")}${stop(n * 3 + 2, "Talk", "💬")}</div></section>`;
    }).join("")}
    <section class="part-card gate" style="${cityPlace(modernGrade < COLLEGE ? modernGrade + 1 : modernGrade)}"><div class="gate-land" aria-hidden="true"></div><div class="gate-words"><span class="part-ribbon">Final check</span><h3>${after ? (modernGrade + 1 === COLLEGE ? "The road to College" : `The road to ${after[0]}`) : "The end of the road"} ${after ? `<b lang="he" dir="rtl">${after[1]}</b>` : ""}</h3><p>${after ? "Pass the check and the next stop opens." : "Show everything you know."}</p></div>${stop(CHECK_LEVEL, "Final check", "🏁")}</section>
    <section class="part-card practice"><header><div><span class="part-ribbon">Any time</span><h3>Keep growing</h3><p>Something new every time you play.</p></div></header><div class="practice-stops">${stop(BANK_LEVEL, "New words", "📖")}${modernGrade >= 3 ? stop(TENSE_LEVEL, "Verbs in time", "⏳") + stop(READ_LEVEL, "Without nekudos", "👓") : ""}</div></section>`;
}
// A phone shows one part of a plan at a time (modern-phone.css). Printing always shows them all.
const onPhone = () => window.matchMedia("(max-width: 760px)").matches;
window.addEventListener("beforeprint", () => document.querySelectorAll("details.plan").forEach((part) => { part.open = true; }));
let planOpen = null;
const planTimes = (i) => (i < 3 ? [5, 7, 8, 5] : i < 6 ? [5, 10, 12, 8] : [5, 12, 15, 10]);
function renderPlans() {
  document.getElementById("app-view").className = "view-wrap plans-view";
  const i = planOpen ? planOpen[0] : modernGrade, course = modernCourses[i], times = planTimes(i);
  const units = planOpen && planOpen[1] >= 0 ? [course.units[planOpen[1]]] : course.units;
  return `<div class="grid-top"><div><p class="eyebrow">FOR THE TEACHER</p><h1>Lesson plans</h1><p>The app’s lessons are made from these plans, in the same order.</p></div><button class="check-button quiet" data-modern="print">Print</button></div>
    <div class="plan-grades" role="group" aria-label="Choose a lesson">${modernGradeIds.map((id, n) => `<button class="teacher-button" data-plan="${n}--1" aria-pressed="${n === i}">${n + 1}</button>`).join("")}</div>
    <h2 class="plan-title">${gradeTitle(i)} <small>${schoolLevel(i)}</small>${units.length === 1 ? ` <button class="teacher-button" data-plan="${i}--1">All 5 parts</button>` : ""}</h2>
    ${units.map((unit) => {
      const words = unit.words.filter(allowedWord);
      return `<details class="simple-card plan" ${onPhone() && units.length > 1 ? "" : "open"}><summary><h3>${course.units.indexOf(unit) + 1}. ${unit.title} <b lang="he" dir="rtl">${unit.he}</b></h3></summary>
      <p><strong>Goal:</strong> students can ${unit.goal[0].toLowerCase()}${unit.goal.slice(1)}.</p>
      <h4>1. Open (${times[0]} minutes)</h4><p>Greet the class in Hebrew. ${course.units.indexOf(unit) ? `Ask two or three questions from the last part, “${course.units[course.units.indexOf(unit) - 1].title}.”` : i ? "Ask what they remember from the lesson before." : "Say שָׁלוֹם to each child and wait for an answer."}</p>
      <h4>2. New words (${times[1]} minutes) · app lesson “Words”</h4><p>${i < 3 ? "Say each word, show the picture or the real thing, and have everyone repeat it." : "Say each word in a short sentence. Students repeat, then use it themselves."}</p><table class="plan-words">${words.map((word) => `<tr><td lang="he" dir="rtl">${word[0]}</td><td>${word[4]}</td><td>${meaningOf(word)}</td></tr>`).join("")}</table>
      <h4>3. How it works (${times[2]} minutes) · app lesson “Sentences”</h4><p><strong>${unit.point}.</strong> ${unit.explain}</p><ul>${unit.lines.map(([hebrew, en]) => `<li><b lang="he" dir="rtl">${hebrew}</b> ${en}</li>`).join("")}</ul>
      <h4>4. Conversations (${times[3]} minutes) · app lesson “Talk”</h4><p>Pick one, or do all three on different days. Read it to the class, read it together, then have pairs act it out and switch parts.</p>${unit.talks.map(({ people, talk }) => `<ol class="plan-talk">${talk.map((line) => `<li><small>${people[line.who === "A" ? 0 : 1]}</small> <b lang="he" dir="rtl">${line.he}</b> <span>${line.en}</span></li>`).join("")}</ol>`).join("")}
      <h4>5. Do it together</h4><p>${unit.activity}</p>
      <h4>6. Check</h4><p>Each student ${i < 3 ? "says three of the words and one sentence" : i < 7 ? "says one of the sentences with a change of their own" : "talks for half a minute on the topic, with at least three of the new words"} before leaving.</p></details>`;
    }).join("")}`;
}

/* ---------- Dictionary page ---------- */
let search = { text: "", kind: "", grade: "", shown: 30, open: "" };
let formIndex = null; // where each verb form belongs
const dictionaryKinds = { n: "Noun", v: "Verb", a: "Adjective", d: "Adverb", x: "Phrase", p: "Small word", u: "Number", g: "Place or date", z: "Zohar" };
function findWords() {
  const text = search.text.trim().toLowerCase(), hebrew = /[\u05d0-\u05ea]/.test(text), key = plainHebrew(text);
  let found = dictionary.map((entry, i) => [entry, i]).filter(([entry]) => (!search.kind || entry.k === search.kind) && (search.grade === "" || (entry.k !== "z" && entry.g === Number(search.grade))) && allowedMeaning(entry.m));
  if (!text) return found;
  if (hebrew) {
    if (!formIndex) {
      formIndex = new Map();
      dictionary.forEach((entry, i) => { if (entry.t >= 0) { verbLines ||= verbForms.split("\n"); verbLines[entry.t].split(",").forEach((form) => { const plain = plainHebrew(form); [plain, fullSpelling(form)].forEach((item) => { if (item) formIndex.set(item, [...(formIndex.get(item) || []), i]); }); }); } });
    }
    const byForm = new Set(formIndex.get(key) || []);
    const rank = ([entry, i]) => (entry.p === key || plainHebrew(entry.v) === key ? 0 : byForm.has(i) || entry.f.some((form) => plainHebrew(form) === key) ? 1 : entry.p.startsWith(key) ? 2 : entry.p.includes(key) ? 3 : 9);
    return found.map((item) => [rank(item), item]).filter(([order]) => order < 9).sort((a, b) => a[0] - b[0]).map(([, item]) => item);
  }
  const bases = englishBases(text), start = (item) => new RegExp(`(^|[^a-z])${item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i"), word = start(text);
  const whole = (item) => new RegExp(`(^|[^a-z])${item}([^a-z]|$)`, "i");
  const rank = ([entry]) => {
    const all = entry.m.toLowerCase().split(/[;,] */), is = (item) => all.some((meaning) => meaning === item || meaning === `to ${item}`);
    return is(text) ? 0 : bases.some((base) => all[0] === `to ${base}`) ? .5 : bases.some(is) ? 1 : word.test(entry.m) ? 2 : bases.some((base) => whole(base).test(entry.m)) ? 3 : entry.r.toLowerCase().startsWith(text) ? 4 : 9;
  };
  const sorted = found.map((item) => [rank(item), item]).filter(([order]) => order < 9).sort((x, y) => x[0] - y[0]).map(([, item]) => item);
  if (sorted.length || text.length < 4) return sorted;
  // Nothing at all: words that are one letter away, for a slip in the spelling.
  return found.filter(([entry]) => entry.m.toLowerCase().split(/[^a-z]+/).some((item) => item.length > 3 && oneOff(item, text)));
}
// English words that change: “sunk” and “sank” are looked up as “sink.” The first word of each group is the one in the dictionary.
const englishGroups = "sink sank sunk|go went gone|be was were been am is are|have had has|do did done does|say said|eat ate eaten|drink drank drunk|see saw seen|come came|take took taken|give gave given|get got gotten|make made|know knew known|think thought|find found|tell told|write wrote written|speak spoke spoken|read|run ran|swim swam swum|sing sang sung|ring rang rung|begin began begun|break broke broken|bring brought|build built|burn burnt|buy bought|catch caught|choose chose chosen|cost|cut|dig dug|draw drew drawn|dream dreamt|drive drove driven|fall fell fallen|feed fed|feel felt|fight fought|fly flew flown|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|grow grew grown|hang hung|hear heard|hide hid hidden|hold held|hurt|keep kept|lead led|lean leant|learn learnt|leave left|lend lent|let|lie lay lain|light lit|lose lost|mean meant|meet met|pay paid|put|quit|ride rode ridden|rise rose risen|sell sold|send sent|set|shake shook shaken|shine shone|shoot shot|show shown|shrink shrank shrunk|shut|sit sat|sleep slept|slide slid|smell smelt|spend spent|spin spun|split|spread|stand stood|steal stole stolen|stick stuck|sting stung|strike struck|swear swore sworn|sweep swept|swing swung|teach taught|tear tore torn|throw threw thrown|understand understood|wake woke woken|wear wore worn|weave wove woven|weep wept|win won|wind wound|child children|foot feet|tooth teeth|mouse mice|goose geese|person people|knife knives|leaf leaves|life lives|wife wives|wolf wolves|half halves|shelf shelves|good better best|bad worse worst".split("|").map((group) => group.split(" "));
function englishBases(text) {
  const word = text.replace(/^(to|i|you|he|she|it|we|they|has|have|had|was|were|is|are|a|an|the) (?=[a-z])/g, "").replace(/^(has|have|had|was|were|is|are|been) /, "");
  if (!/^[a-z]+$/.test(word)) return word === text ? [] : [word];
  const bases = new Set(englishGroups.filter((group) => group.includes(word)).map((group) => group[0]));
  const add = (stem) => { if (stem.length > 2) { bases.add(stem); bases.add(`${stem}e`); if (/([^aeiouls])\1$/.test(stem)) bases.add(stem.slice(0, -1)); } };
  if (/ies$/.test(word) || /ied$/.test(word)) bases.add(`${word.slice(0, -3)}y`);
  if (/(ing)$/.test(word)) add(word.slice(0, -3));
  if (/ed$/.test(word)) add(word.slice(0, -2));
  if (/es$/.test(word)) add(word.slice(0, -2));
  if (/[^s]s$/.test(word)) add(word.slice(0, -1));
  if (/(er|est)$/.test(word)) { const stem = word.replace(/(er|est)$/, ""); add(stem); if (/i$/.test(stem)) bases.add(`${stem.slice(0, -1)}y`); }
  if (word !== text) bases.add(word);
  bases.delete(text);
  return [...bases];
}
// The way a word is spelled without nekudos: with a ו for an “oo” or “oh,” and a י for an “ee” before a dagesh.
function fullSpelling(word) {
  const parts = clusters(word);
  // מִ “from” and הִ of the past do not take a י: ממני, הגיע. But מיטה, מילה, מידה and מיליון do.
  const bare = parts[0]?.includes("\u05b4") && (parts[0][0] === "ה" || (parts[0][0] === "מ" && !/^מ(ט|ל|דה)/.test(plainHebrew(word))));
  return parts.map((part, i) => {
    const next = parts[i + 1] || "";
    const o = part.includes("\u05b9") && part[0] !== "ו" && next[0] !== "א" && next[0] !== "ו" && !(next === "ה" && i === parts.length - 2);
    const e = !(bare && i === 0) && part.includes("\u05b4") && next && next[0] !== "י" && next[0] !== "ו" && next.includes("\u05bc");
    return part[0] + (part.includes("\u05bb") || o ? "ו" : e ? "י" : "");
  }).join("");
}
const everyday = (text) => text.split(" ").map((word) => (word === "עַכְשָׁו" || word === "וְעַכְשָׁו" ? plainHebrew(word).replace("שו", "שיו") : fullSpelling(word) + (word.match(/[.,]$/)?.[0] || ""))).join(" ");
function sentencesWith(entry) {
  const forms = new Set([entry.p, plainHebrew(entry.v), ...entry.f.map(plainHebrew), ...(entry.t >= 0 ? Object.values(verbTable(entry)).map(plainHebrew) : [])].filter((form) => form.length > 1));
  return linesOf(modernCourses.flatMap((course) => course.units)).filter(([he]) => tokensOf(he).some((word) => { const plain = plainHebrew(word); return forms.has(plain) || (plain.length > 3 && forms.has(plain.replace(/^[הובלמכש]/, ""))); })).slice(0, 3);
}
function dictionaryEntry([entry, i]) {
  const open = search.open === i, shown = entry.v ? entry.v.split("/").join(" / ") : entry.p, verb = entry.t >= 0;
  const labels = entry.k === "a" ? ["feminine", "plural", "feminine plural"] : ["plural"];
  const lines = open ? sentencesWith(entry) : [];
  return `<li class="simple-card entry ${open ? "open" : ""}"><button class="entry-top" data-entry-open="${i}" aria-expanded="${open}"><b lang="he" dir="rtl">${shown}</b><span><strong>${styleMeaning(entry.m.split("; ").join(" · "))}</strong><small>${dictionaryKinds[entry.k]}${entry.r ? ` · ${escapeText(entry.r)}` : ""}${entry.k === "z" ? "" : ` · ${gradeTitle(entry.g)}`}${verb ? " · all tenses" : ""}</small></span></button>${open ? `<div class="entry-more">${sayButton(entry.v.split("/")[0] || entry.p)}${entry.k === "z" ? "<p>From the Zohar, Idra Rabba.</p>" : ""}
    ${entry.v && plainHebrew(entry.v) !== entry.p ? `<p>Written without nekudos: <b lang="he" dir="rtl">${entry.p}</b></p>` : ""}${entry.v.includes("/") ? "<p>This spelling can be read in more than one way.</p>" : ""}
    ${entry.f.some(Boolean) ? `<p>${entry.f.map((form, n) => (form ? `${labels[n] || "form"}: <b lang="he" dir="rtl">${form}</b>` : "")).filter(Boolean).join(" · ")}</p>` : ""}
    ${verb ? `${verbTable(entry).INF ? `<p>To: <b lang="he" dir="rtl">${verbTable(entry).INF}</b></p>` : ""}${tenseTable(entry, ["PST", "PRS", "FUT", "IMP"])}` : ""}
    ${lines.length ? `<h4>In a sentence</h4><ul class="learn-lines">${lines.map(([he, en]) => `<li><b lang="he" dir="rtl">${he}</b><span>${en}</span>${sayButton(he)}</li>`).join("")}</ul>` : ""}</div>` : ""}</li>`;
}
function dictionaryResults() {
  const found = findWords();
  if (!found.length) return `<p class="entry-count">0 words</p><div class="simple-card"><p class="log-empty">Nothing found for “${escapeText(search.text.trim())}.” Try a simpler word, or another word with the same meaning.${tzniusOn() ? " The tznius rules leave some words out." : ""}</p></div>`;
  return `<p class="entry-count">${found.length.toLocaleString("en-US")} ${found.length === 1 ? "word" : "words"}</p><ul class="entries">${found.slice(0, search.shown).map(dictionaryEntry).join("")}</ul>${found.length > search.shown ? `<button class="check-button quiet" data-modern="more-words">Show more</button>` : ""}`;
}
function renderDictionary() {
  document.getElementById("app-view").className = "view-wrap dictionary-view";
  if (!dictionary) { loadDictionary(render); return `<div class="simple-card"><p>Opening the dictionary…</p></div>`; }
  const option = (value, label, chosen) => `<option value="${value}" ${String(chosen) === String(value) ? "selected" : ""}>${label}</option>`;
  return `<div class="grid-top"><div><p class="eyebrow">MODERN HEBREW</p><h1>Dictionary</h1><p>Look up a word in Hebrew or English. Tap it for its forms, its tenses and a sentence.</p></div></div>
    <div class="dictionary-search"><input id="dictionary-text" type="search" autocomplete="off" spellcheck="false" placeholder="Hebrew or English" aria-label="Look up a word" value="${escapeText(search.text)}" /><select id="dictionary-kind" aria-label="Kind of word">${option("", "All kinds", search.kind)}${Object.entries(dictionaryKinds).map(([id, label]) => option(id, label, search.kind)).join("")}</select><select id="dictionary-grade" aria-label="Lesson">${option("", "All lessons", search.grade)}${modernGradeIds.map((_, i) => option(i, gradeTitle(i), search.grade)).join("")}</select></div>
    <div id="dictionary-results">${dictionaryResults()}</div>
    <p class="word-credit">Words and forms from <a href="https://en.wiktionary.org" target="_blank" rel="noopener">Wiktionary</a> contributors and <a href="https://github.com/unimorph/heb" target="_blank" rel="noopener">UniMorph</a>, CC BY-SA; word frequency from OpenSubtitles by hermitdave. More words from <a href="WORDNET-LICENSE.txt" target="_blank" rel="noopener">Hebrew WordNet</a> (University of Haifa) and Princeton WordNet, and Tanach words from <a href="https://www.stepbible.org" target="_blank" rel="noopener">STEPBible</a>, CC BY. Others were written for Leshoni. Chosen and shortened for Leshoni.</p>`;
}
document.addEventListener("input", (event) => {
  if (event.target.id === "dictionary-text") search.text = event.target.value;
  else if (event.target.id === "dictionary-kind") search.kind = event.target.value;
  else if (event.target.id === "dictionary-grade") search.grade = event.target.value;
  else return;
  search.shown = 30;
  search.open = "";
  document.getElementById("dictionary-results").innerHTML = dictionaryResults();
});

/* ---------- Clicks ---------- */
function handleModernClick(target) {
  const { say: text, modernGrade: grade, plan, modern, entryOpen, side } = target.dataset;
  if (handleTalksClick(target)) return true;
  if (text) { say(text); return true; }
  if (target.dataset.talkLine) { if (target.parentElement.classList.toggle("open")) say(target.dataset.talkLine); return true; }
  if (side) {
    if (side === state.side) return true;
    leaveQuestion();
    state.side = side;
    saveState();
    applySide();
    setActiveView("home");
    window.scrollTo(0, 0);
    showToast(side === "modern" ? "Modern Hebrew is on." : "Lashon hakodesh is on.");
    return true;
  }
  if (grade !== undefined) {
    if (!modernOpen(Number(grade))) { showToast(`Finish ${gradeTitle(Number(grade) - 1)} first. A teacher can also choose the starting lesson in Settings.`); return true; }
    modernGrade = Number(grade);
    activeCourse = null;
    activeView = "modern-grade";
    render();
    window.scrollTo(0, 0);
    return true;
  }
  if (plan) { const [, i, n] = plan.match(/^(\d+)-(-?\d+)$/); planOpen = [Number(i), Number(n)]; setActiveView("plans"); window.scrollTo(0, 0); return true; }
  if (modern === "print") { window.print(); return true; }
  if (modern === "more-words") { search.shown += 60; render(); return true; }
  if (entryOpen !== undefined) { search.open = search.open === Number(entryOpen) ? "" : Number(entryOpen); document.getElementById("dictionary-results").innerHTML = dictionaryResults(); document.querySelector(`[data-entry-open="${entryOpen}"]`)?.focus({ preventScroll: true }); return true; }
  return false;
}
