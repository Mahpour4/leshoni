// Pick a Gemara: a masechta of the Bavli, and then a perek. Three units use it:
//   Keriah: read the words of the perek out loud, 15 on a page.   Gemara words: learn the words of the perek.   Phrases: go daf by daf.
// The words and phrases are in the gemara folder, one file for each masechta, loaded when it is picked. A file is a list of perakim:
//   [ name of the perek + its words (word|meaning), its dapim (#daf, then phrase|meaning of each word/…|the whole phrase, when the order is different) ]
// A phrase that starts with : is on amud beis. ~ means that the word belongs to the meaning before it.
// The text is the vocalized Bavli of Dicta (CC BY-SA). The meanings were matched by computer and should be checked by a teacher.
const gemaraShas = {};
// masechta: [seder, Hebrew name, name in each pronunciation, number of perakim]
const shasList = {
  berakhot: ["Zera’im", "ברכות", "{Berachot|Berachos||Berakhoth}", 9],
  shabbat: ["Mo’ed", "שבת", "{Shabbat|Shabbos||Shabbath}", 24], eruvin: ["Mo’ed", "עירובין", "Eruvin", 10], pesachim: ["Mo’ed", "פסחים", "{Pesachim|||Pesahim}", 10],
  yoma: ["Mo’ed", "יומא", "Yoma", 8], sukkah: ["Mo’ed", "סוכה", "{Sukkah|||Sukkoh}", 5], beitzah: ["Mo’ed", "ביצה", "{Beitzah|||Besoh}", 5],
  "rosh-hashanah": ["Mo’ed", "ראש השנה", "Rosh Hashanah", 4], taanit: ["Mo’ed", "תענית", "{Ta’anit|Ta’anis||Ta’anith}", 4], megillah: ["Mo’ed", "מגילה", "{Megillah|||Megilloh}", 4],
  "moed-katan": ["Mo’ed", "מועד קטן", "{Mo’ed Katan|||Mo’ed Qaton}", 3], chagigah: ["Mo’ed", "חגיגה", "{Chagigah|||Hagigoh}", 3],
  yevamot: ["Nashim", "יבמות", "{Yevamot|Yevamos||Yevamoth}", 16], ketubot: ["Nashim", "כתובות", "{Ketubot|Kesubos||Kethuboth}", 13], nedarim: ["Nashim", "נדרים", "Nedarim", 11],
  nazir: ["Nashim", "נזיר", "Nazir", 9], sotah: ["Nashim", "סוטה", "{Sotah|||Sotoh}", 9], gittin: ["Nashim", "גיטין", "Gittin", 9], kiddushin: ["Nashim", "קידושין", "{Kiddushin|||Qiddushin}", 4],
  "bava-kamma": ["Nezikin", "בבא קמא", "{Bava Kamma|||Bava Qamma}", 10], "bava-metzia": ["Nezikin", "בבא מציעא", "{Bava Metzia|||Bava Mesi’a}", 10], "bava-batra": ["Nezikin", "בבא בתרא", "{Bava Batra|Bava Basra||Bava Bathra}", 10],
  sanhedrin: ["Nezikin", "סנהדרין", "Sanhedrin", 11], makkot: ["Nezikin", "מכות", "{Makkot|Makkos||Makkoth}", 3], shevuot: ["Nezikin", "שבועות", "{Shevuot|Shevuos||Shevuoth}", 8],
  "avoda-zara": ["Nezikin", "עבודה זרה", "Avodah Zarah", 5], horayot: ["Nezikin", "הוריות", "{Horayot|Horayos||Horayoth}", 3],
  zevachim: ["Kodashim", "זבחים", "{Zevachim|||Zevahim}", 14], menachot: ["Kodashim", "מנחות", "{Menachot|Menachos||Menahoth}", 13], chullin: ["Kodashim", "חולין", "{Chullin|||Hullin}", 12],
  bekhorot: ["Kodashim", "בכורות", "{Bechorot|Bechoros||Bekhoroth}", 9], arakhin: ["Kodashim", "ערכין", "{Arachin|||‘Arakhin}", 9], temurah: ["Kodashim", "תמורה", "{Temurah|||Temuroh}", 7],
  keritot: ["Kodashim", "כריתות", "{Keritot|Kerisos||Kerithoth}", 6], meilah: ["Kodashim", "מעילה", "{Me’ilah|||Me’iloh}", 6], tamid: ["Kodashim", "תמיד", "{Tamid|||Tomid}", 7],
  niddah: ["Taharot", "נידה", "{Niddah|||Niddoh}", 10]
};
const sederNames = { "Mo’ed": "מועד", "Zera’im": "זרעים", Nashim: "נשים", Nezikin: "נזיקין", Kodashim: "קדשים", Taharot: "טהרות" };
const masechtaName = (id) => inBase(shasList[id][2]);
const perekWord = () => inBase("{Perek|||Pereq}");
// With the tznius rules on, masechtos that are not for a class of children are left out, and so are the names of some perakim.
const shasOpen = (id) => !(tzniusOn() && id === "niddah");
const hiddenPerek = (name) => /בתולה|אנוסה|הבא על|נערות|נערה|הערל|סורר/.test(name.replace(/[\u0591-\u05c7]/g, ""));

/* ---------- Reading a masechta ---------- */
const shasWaiting = {};
function loadShas(id, then) {
  if (gemaraShas[id]) { then(); return; }
  (shasWaiting[id] ||= []).push(then);
  if (shasWaiting[id].length > 1) return;
  const script = document.createElement("script");
  const waiting = () => { const all = shasWaiting[id]; delete shasWaiting[id]; return all; };
  script.src = `gemara/${id}.js?v=${APP_VERSION}`;
  script.onload = () => waiting().forEach((next) => next());
  script.onerror = () => { waiting(); script.remove(); shasAt.masechta = ""; showToast("That masechta did not open. Check the internet and try again."); if (activeView === "shas") render(); };
  document.head.append(script);
}
const shasRead = new Map();
// { name, words: [[Hebrew, meaning]], dapim: [{ daf, phrases }] } for each perek.
function perakim(id) {
  if (!shasRead.has(id)) shasRead.set(id, gemaraShas[id].map(([first, second]) => {
    const [name, ...words] = first.split("\n");
    const dapim = second.split("#").slice(1).map((text) => {
      const [daf, ...lines] = text.trim().split("\n");
      return { daf, phrases: lines.map((line, i) => readPhrase(line, `${daf}${i}`)) };
    });
    return { name, words: words.map((line) => line.split("|")), dapim };
  }));
  return shasRead.get(id);
}
function readPhrase(line, id) {
  const [hebrew, glosses, whole] = line.replace(/^:/, "").split("|");
  const words = hebrew.split(" ");
  // The words in groups: a set expression of two or three words has one meaning.
  const parts = [];
  glosses.split("/").forEach((gloss, i) => { if (gloss === "~" && parts.length) parts[parts.length - 1][0] += ` ${words[i]}`; else parts.push([words[i], gloss]); });
  return { id, hebrew, words, parts, meaning: whole || parts.map((part) => part[1]).join(" "), amud: line[0] === ":" ? "b" : "a" };
}
const allowedPhrase = (phrase) => allowedMeaning(phrase.meaning) && phrase.parts.every(([word, meaning]) => allowedMeaning(meaning, word));
const allowedPhrases = (phrases) => phrases.filter(allowedPhrase);

/* ---------- The places: "shas/sukkah/0" is a perek, "shas/sukkah/0/ב" is a daf of it, and "common" is the common phrases ---------- */
const isShas = (level) => typeof level === "string";
const shasPlace = (level) => { const [, id, perek, daf] = level.split("/"); return { id, perek: Number(perek), daf }; };
const perekPlace = (id, perek) => `shas/${id}/${perek}`;
const shasDone = (level) => levelsDone(openUnit).includes(level);
const dafName = (daf) => (communityStyle().id === "conservative" ? String(dafNumber(daf)) : daf);
const dafNumber = (daf) => [...daf].reduce((sum, letter) => sum + ({ א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9, י: 10, כ: 20, ל: 30, מ: 40, נ: 50, ס: 60, ע: 70, פ: 80, צ: 90, ק: 100 })[letter], 0);
function shasTitle(level) {
  if (level === "common") return "Common phrases";
  const { id, perek, daf } = shasPlace(level);
  return daf ? `${masechtaName(id)}, daf ${dafName(daf)}` : `${masechtaName(id)}, ${perekWord()} ${perekName(perek + 1)}`;
}
// Every daf of a masechta in order. A daf with two perakim comes up once for each.
function shasDapim(id) { return perakim(id).flatMap(({ dapim }, perek) => dapim.filter(({ phrases }) => allowedPhrases(phrases).length).map(({ daf }) => `${perekPlace(id, perek)}/${daf}`)); }
function dafPhrases(level) { const { id, perek, daf } = shasPlace(level); return allowedPhrases(perakim(id)[perek].dapim.find((item) => item.daf === daf).phrases); }
function dafLeft(level) { const seen = state.shasSeen[level] || []; return dafPhrases(level).filter((phrase) => !seen.includes(phrase.id)).length; }
// What comes after this perek or daf.
function nextShas(level) {
  if (level === "common") return null;
  const { id, perek, daf } = shasPlace(level);
  if (daf) { const all = shasDapim(id); return all[all.indexOf(level) + 1] || null; }
  return perakim(id)[perek + 1] ? perekPlace(id, perek + 1) : null;
}

/* ---------- Questions ---------- */
const PART = 7; // phrases in one lesson
function makeShasLesson(level) {
  const { id, perek, daf } = level === "common" ? {} : shasPlace(level);
  if (!daf && level !== "common") {
    const words = perakim(id)[perek].words;
    const pool = [...words, ...words, ...gemaraBank]; // Wrong options are mostly words of the same perek.
    const deal = dealWords(words, state.shasSeen[level] || [], pool, []);
    const made = makeWordQuestions(wordTypes, deal);
    state.shasSeen = { ...state.shasSeen, [level]: deal.seen() };
    return made;
  }
  let phrases, near;
  if (level === "common") {
    near = gemaraPhrases.map(([hebrew, , meaning], i) => readPhrase(`${hebrew}|${hebrew.split(" ").map((_, n) => (n ? "~" : meaning)).join("/")}`, String(i)));
    phrases = near;
  } else {
    phrases = dafPhrases(level);
    near = allowedPhrases(perakim(id)[perek].dapim.flatMap((item) => item.phrases));
    if (near.length < 30) near = allowedPhrases(perakim(id).flatMap((item) => item.dapim.flatMap((page) => page.phrases)));
  }
  const seen = state.shasSeen[level] || [];
  let fresh = phrases.filter((phrase) => !seen.includes(phrase.id));
  if (!fresh.length) fresh = level === "common" ? shuffled(phrases) : phrases; // All of them have come up: start again.
  // A daf goes in the order of the page. Two or three that would be left over join the last lesson.
  const now = fresh.length <= PART + 3 ? fresh.slice() : fresh.slice(0, PART);
  for (const phrase of shuffled(phrases)) { if (now.length >= 4) break; if (!now.includes(phrase)) now.push(phrase); }
  const shas = fresh.length === phrases.length && seen.length ? [] : seen; // what came up before this lesson
  if (level === "common") return [{ correct: 0, passive: true, kind: "daf", cue: "First, learn them", prompt: "Read these phrases out loud. The questions come next.", term: "", options: [], lines: now, shas, note: "" }, ...makePhraseQuestions(now, near)];
  // Every line of the daf is a question by itself, in the order of the page, and a tap on a word tells what it means. Then mixed practice.
  const lines = now.map((phrase, i) => ({ correct: 0, line: phrase, shown: [], shas, cue: `Line ${i + 1} of ${now.length}`, prompt: "What does this line of Gemara say?", term: phraseTerm(phrase), options: [phrase, ...otherPhrases(near, phrase, 2)].map(phraseMeaning), note: `The line says: ${phraseMeaning(phrase)}` }));
  return [...lines, ...makePhraseQuestions(now, near, Math.min(5, now.length + 1))];
}
// The line, word by word. The meaning of a word shows after a tap.
function lineWords(question) {
  return `<p class="line-help"><span>Read it out loud.</span> ${question.line.parts.length > 1 ? "Tap a word" : "Tap it"} to see what it means.</p><div class="line-words" lang="he" dir="rtl">${question.line.parts.map(([word, meaning], i) => `<button class="line-word ${question.shown.includes(i) || answered ? "shown" : ""}" data-line-word="${i}" aria-label="${question.shown.includes(i) || answered ? "" : "Show the meaning of "}${word}"><b>${word}</b><small lang="en" dir="ltr">${question.shown.includes(i) || answered ? styleNames(meaning) : "?"}</small></button>`).join("")}</div>`;
}
const phraseMeaning = (phrase) => styleNames(phrase.meaning);
const partLine = (phrase) => phrase.parts.map(([word, meaning]) => `<span class="phrase-part">${hebrewKey(word)} ${styleNames(meaning)}</span>`).join(" ");
const phraseNote = (phrase) => `${hebrewKey(phrase.hebrew)} ${phraseMeaning(phrase)}${phrase.parts.length > 1 ? `<span class="phrase-parts">${partLine(phrase)}</span>` : ""}`;
// Two phrases are too much alike to be options of one question when they share most of their words.
function alikePhrases(a, b) {
  const one = new Set(tokens(a.meaning)), two = new Set(tokens(b.meaning));
  const both = [...one].filter((word) => two.has(word)).length;
  const known = plainText(a.hebrew).replace(/[\u0591-\u05c7]/g, "") === plainText(b.hebrew).replace(/[\u0591-\u05c7]/g, "");
  return known || both / Math.min(one.size, two.size) > .74;
}
function otherPhrases(near, phrase, count) {
  const picked = [];
  const sizes = (other) => Math.abs(other.words.length - phrase.words.length);
  for (const other of shuffled(near).sort((a, b) => Math.min(2, sizes(a)) - Math.min(2, sizes(b)))) {
    if (picked.length === count) break;
    if ([phrase, ...picked].every((item) => item !== other && !alikePhrases(item, other))) picked.push(other);
  }
  return picked;
}
function makePhraseQuestions(now, near, count = now.length < 4 ? now.length * 2 : Math.max(8, Math.min(10, now.length + 2))) {
  const others = (phrase, count) => otherPhrases(near, phrase, count);
  const turns = shuffled(now);
  let turn = 0;
  // The next phrase that fits. Each one has its turn before any comes up again.
  const take = (test = () => true) => {
    for (let i = 0; i < turns.length; i += 1) {
      const phrase = turns[(turn + i) % turns.length];
      if (test(phrase)) { turns.splice((turn + i) % turns.length, 1); turns.push(phrase); return phrase; }
    }
    turn = 0;
    return null;
  };
  const clear = (part) => !/^\(|^·$/.test(part[1]) && !part[0].includes(" ") && plainText(part[0]).replace(/[^א-ת]/g, "").length > 2;
  const types = {
    choice() {
      const phrase = take();
      const parts = phrase.parts.filter(clear);
      if (phrase.parts.length > 2 && parts.length && Math.random() < .45) {
        const [word, meaning] = shuffled(parts)[0];
        const wrong = [];
        for (const [other, says] of shuffled(near.flatMap((item) => item.parts.filter(clear)))) { if (wrong.length === 3) break; if (other !== word && [meaning, ...wrong].every((item) => !tooClose(item, says) && item !== says)) wrong.push(says); }
        return { cue: "A word in the line", prompt: `What does ${hebrewKey(word)} mean here?`, term: `<span class="phrase-term">${phrase.words.map((item) => (item === word ? `<u class="asked">${item}</u>` : item)).join(" ")}</span>`, options: [meaning, ...wrong].map(styleNames), note: phraseNote(phrase) };
      }
      return { cue: "Multiple choice", prompt: "What do these words say?", term: phraseTerm(phrase), options: [phrase, ...others(phrase, 3)].map(phraseMeaning), note: phraseNote(phrase) };
    },
    truth() {
      const phrase = take();
      const right = Math.random() < .5;
      return { cue: "True or false", prompt: `True or false: these words say “${phraseMeaning(right ? phrase : others(phrase, 1)[0])}.”`, term: phraseTerm(phrase), options: right ? ["True", "False"] : ["False", "True"], fixed: true, note: phraseNote(phrase) };
    },
    find() {
      const phrase = take();
      return { cue: "Find the words", prompt: "Which words of the Gemara say this?", term: english(phraseMeaning(phrase)), options: [phrase, ...others(phrase, 3)].map((item) => `<span class="phrase-option">${item.hebrew}</span>`), letters: true, small: true, note: phraseNote(phrase) };
    },
    phrase() {
      const phrase = take((item) => item.parts.length > 1 && item.parts.some(clear));
      if (!phrase) return types.choice();
      const [word, meaning] = shuffled(phrase.parts.filter(clear))[0];
      const spot = phrase.words.indexOf(word);
      const wrong = [];
      for (const [other, says] of shuffled(near.flatMap((item) => item.parts.filter(clear)))) { if (wrong.length === 3) break; if (!phrase.words.includes(other) && !wrong.includes(other) && !tooClose(says, meaning)) wrong.push(other); }
      return { cue: "Fill in the word", prompt: `The missing word means “${styleNames(meaning)}.”`, term: `<span class="phrase-term">${phrase.words.map((item, i) => (i === spot ? `<span class="game-blank wide" aria-label="missing word"></span>` : item)).join(" ")}</span>`, options: [word, ...wrong], letters: true, note: phraseNote(phrase) };
    },
    order() {
      const phrase = take((item) => item.words.length >= 3 && item.words.length <= 8 && new Set(item.words).size === item.words.length);
      if (!phrase) return types.find();
      let tiles = shuffled(phrase.words);
      while (tiles.join() === phrase.words.join()) tiles = shuffled(phrase.words);
      return { kind: "build", wide: true, cue: "Put it in order", prompt: `Put the words of the Gemara in order: “${phraseMeaning(phrase)}.”`, term: "", options: [], answer: phrase.words.join(""), answerText: phrase.hebrew, tiles, note: phraseNote(phrase) };
    },
    match() {
      const set = [];
      for (const phrase of shuffled(now).sort((a, b) => Math.max(4, a.words.length) - Math.max(4, b.words.length))) { if (set.length < 4 && set.every((other) => !alikePhrases(other, phrase))) set.push(phrase); }
      if (set.length < 3) return types.choice();
      return { kind: "match", lines: true, cue: "Matching", prompt: "Match the words of the Gemara to what they say.", term: "", options: [], items: set.map((phrase) => ({ word: phrase.hebrew, answer: phraseMeaning(phrase) })), left: shuffled(set.map((_, i) => i)), right: shuffled(set.map((_, i) => i)), note: set.map((phrase) => `${hebrewKey(phrase.hebrew)} ${phraseMeaning(phrase)}`).join("<br />") };
    }
  };
  return planTypes(Object.keys(types), count).map((type) => ({ correct: 0, ...types[type]() }));
}
const phraseTerm = (phrase) => `<span class="phrase-term">${phrase.hebrew}</span>`;
// The common phrases, to read before the questions.
function dafBoard(question) {
  return `<div class="daf-lines">${question.lines.map((phrase, i) => `<button class="daf-line" data-game="y${i}" aria-expanded="${game.said.includes(i)}"><b lang="he" dir="rtl">${phrase.hebrew}</b><span>${phraseMeaning(phrase)}</span>${game.said.includes(i) && phrase.parts.length > 1 ? `<small class="phrase-parts">${partLine(phrase)}</small>` : ""}</button>`).join("")}</div>`;
}
// Called when a lesson is finished: the lines of this lesson do not come up again until the whole daf has.
function finishShas() {
  const first = lesson.find((question) => question.shas);
  if (first) state.shasSeen = { ...state.shasSeen, [activeLevel]: [...new Set([...first.shas, ...(first.lines || lesson.filter((question) => question.line).map((question) => question.line)).map((phrase) => phrase.id)])] };
}

/* ---------- Keriah from a perek: the words on the reading page ---------- */
let keriahPick = ""; // "shas/sukkah/0" while the page is from a Gemara
function shasReading() {
  const { id, perek } = shasPlace(keriahPick);
  const words = perakim(id)[perek].words.filter(allowedWord);
  return { title: shasTitle(keriahPick), focus: "Words of this perek", words: words.map(([hebrew, meaning]) => ({ hebrew, meaning: styleMeaning(meaning), from: "" })) };
}

/* ---------- The page to pick from ---------- */
let shasAt = { masechta: "" };
function openShas(unit, masechta = state.shasLast[unit] || "") {
  openUnit = courses.find((course) => course.id === unit);
  activeCourse = null;
  activeView = "shas";
  shasAt = { masechta: masechta && shasOpen(masechta) ? masechta : "" };
  render();
  window.scrollTo(0, 0);
}
const shasAbout = { keriah: "Pick a masechta and a perek, and read its words out loud.", gemara: "Pick a masechta and a perek, and learn its words.", phrases: "Pick a masechta and a perek, and learn it daf by daf." };
// The button on the Keriah and Gemara pages that opens this page.
function shasBanner(unit) { return `<button class="shas-banner" data-shas-unit="${unit}"><span lang="he" dir="rtl">גמ׳</span><strong>Pick a Gemara</strong><small>${unit === "keriah" ? "Read the words of any perek in Shas" : "Learn the words of any perek in Shas"}</small></button>`; }
function masechtaCard(id) {
  const mine = levelsDone(openUnit).filter((level) => isShas(level) && level.startsWith(`shas/${id}/`)).length;
  const count = shasList[id][3];
  return `<button class="tanach-card shas-card" data-masechta="${id}"><em lang="he" dir="rtl">${shasList[id][1]}</em><strong>${masechtaName(id)}</strong><span>${count} perakim${mine ? ` · ${mine} ${openUnit.id === "phrases" ? (mine === 1 ? "daf" : "dapim") : "done"}` : ""}</span></button>`;
}
function renderShas() {
  document.getElementById("app-view").className = "view-wrap tanach-view shas-view";
  const { masechta } = shasAt;
  const credit = `<p class="word-credit">Gemara text vocalized by Dicta: The Israel Center for Text Analysis (www.dicta.org.il), <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA</a>. Meanings are short study notes; check them with a teacher.</p>`;
  const page = (title, about, body) => `<section class="tanach"><div class="unit-heading levels-heading"><div><span class="unit-kicker">${openUnit.title} · PICK A GEMARA</span><h2>${title}</h2><p>${about}</p></div><button class="guide-button" data-shas-back="1">Back</button></div>${body}${credit}</section>`;
  if (!masechta) {
    const common = openUnit.id === "phrases" ? `<div class="tanach-cards"><button class="tanach-card mix ${shasDone("common") ? "done" : ""}" data-start="phrases" data-level="common"><strong>Common phrases</strong><span>Phrases that come up on every daf${shasDone("common") ? " · ✓ done" : ""}</span></button></div>` : "";
    return page("Which masechta?", shasAbout[openUnit.id], common + Object.keys(sederNames).sort((a, b) => Object.values(shasList).findIndex(([seder]) => seder === a) - Object.values(shasList).findIndex(([seder]) => seder === b)).map((seder) => {
      const list = Object.keys(shasList).filter((id) => shasList[id][0] === seder && shasOpen(id));
      return list.length ? `<h3 class="shas-seder">${seder} <span lang="he" dir="rtl">${sederNames[seder]}</span></h3><div class="tanach-cards">${list.map(masechtaCard).join("")}</div>` : "";
    }).join(""));
  }
  if (!gemaraShas[masechta]) { loadShas(masechta, () => { if (activeView === "shas" && !activeCourse) render(); }); return page(masechtaName(masechta), "Opening…", ""); }
  const title = `${masechtaName(masechta)} <span class="shas-title" lang="he" dir="rtl">${shasList[masechta][1]}</span>`;
  const heading = (perek, i) => `<strong>${perekWord()} ${perekName(i + 1)}</strong>${tzniusOn() && hiddenPerek(perek.name) ? "" : `<em lang="he" dir="rtl">${perek.name}</em>`}`;
  if (openUnit.id !== "phrases") return page(title, openUnit.id === "keriah" ? "Pick a perek to read." : "Pick a perek. Every lesson has new words and different kinds of questions.", `<div class="tanach-cards">${perakim(masechta).map((perek, i) => {
    const done = shasDone(perekPlace(masechta, i));
    return `<button class="tanach-card shas-perek ${done ? "done" : ""}" data-perek="${perekPlace(masechta, i)}">${heading(perek, i)}<span>${perek.words.filter(allowedWord).length} words${done ? " · ✓ done" : ""}</span></button>`;
  }).join("")}</div>`);
  const dapim = shasDapim(masechta);
  const next = dapim.find((level) => dafLeft(level));
  const started = next && dapim.some((level) => state.shasSeen[level]);
  const button = (level) => {
    const all = dafPhrases(level).length, left = dafLeft(level), { daf } = shasPlace(level);
    const how = !left ? "✓" : left < all ? `${all - left}/${all}` : "";
    return `<button class="daf-button ${!left ? "done" : left < all ? "part" : ""}" data-start="phrases" data-level="${level}" aria-label="Daf ${dafName(daf)}${!left ? ", done" : left < all ? `, ${all - left} of ${all} lines` : ""}"><b lang="he">${dafName(daf)}</b>${how ? `<small>${how}</small>` : ""}</button>`;
  };
  return page(title, "Pick a daf. You learn it line by line: read a line, tap the words you do not know, and choose what it says.", `${next ? `<div class="tanach-cards"><button class="tanach-card mix" data-start="phrases" data-level="${next}"><strong>${started ? "Keep going" : "Start"}: daf ${dafName(shasPlace(next).daf)}</strong><span>${started ? "From where you stopped" : "From the beginning of the masechta"}</span></button></div>` : ""}${perakim(masechta).map((perek, i) => {
    const mine = dapim.filter((level) => shasPlace(level).perek === i);
    return mine.length ? `<section class="shas-dapim"><h3>${heading(perek, i)}</h3><div dir="${communityStyle().id === "conservative" ? "ltr" : "rtl"}">${mine.map(button).join("")}</div></section>` : "";
  }).join("")}`);
}
function handleShasClick(target) {
  const { shasUnit, masechta, perek, shasBack, lineWord } = target.dataset;
  if (lineWord !== undefined) {
    const question = lesson[questionIndex], i = Number(lineWord);
    if (!question?.line || answered) return true;
    question.shown = question.shown.includes(i) ? question.shown.filter((item) => item !== i) : [...question.shown, i];
    render();
    return true;
  }
  if (shasUnit) openShas(shasUnit);
  else if (masechta) { state.shasLast = { ...state.shasLast, [openUnit.id]: masechta }; saveState(); openShas(openUnit.id, masechta); }
  else if (perek) { if (openUnit.id === "keriah") openKeriahPick(perek); else startLesson(openUnit.id, perek); }
  else if (shasBack) {
    if (shasAt.masechta) { state.shasLast = { ...state.shasLast, [openUnit.id]: "" }; saveState(); openShas(openUnit.id, ""); }
    else if (openUnit.id === "phrases") setActiveView("home");
    else { activeView = "levels"; render(); window.scrollTo(0, 0); }
  } else return false;
  return true;
}
// After a lesson: the rest of this daf, the next daf or perek, or another one.
function shasNextButtons() {
  const go = (level, text, quiet = "") => `<button class="check-button ${quiet}" data-start="${activeCourse.id}" data-level="${level}">${text}</button> `;
  const { daf } = activeLevel === "common" ? {} : shasPlace(activeLevel);
  const left = daf ? dafLeft(activeLevel) : 0;
  const next = nextShas(activeLevel);
  const first = left ? go(activeLevel, `More of daf ${dafName(daf)}`) : daf ? (next ? go(next, `Next: daf ${dafName(shasPlace(next).daf)}`) : "") : go(activeLevel, "More");
  return `${first}${!daf && next ? go(next, `Next ${perekWord().toLowerCase()}`, "quiet") : ""}<button class="check-button quiet" data-shas-unit="${activeCourse.id}">Pick another</button>`;
}
