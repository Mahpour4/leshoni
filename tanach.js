// Chumash, Navi, Ketuvim & Rashi. The learner picks Chumash, Navi, Ketuvim or Rashi, then a sefer, then a parasha or some perakim, or a mix.
// Any of them can be learned in any order. The words are in chumash-bank.js, navi-bank.js, ketuvim-bank.js and
// rashi-bank.js. Common words were taken out of the first three at the owner’s request (version 1.30): they made it too easy.
// The Onkelos unit works the same way, by parasha, with the words of onkelos-bank.js. It still has its common words.
// {a|b|c|d} gives the Standard, Ashkenaz, Sephardi and Teimani spelling. english is used by styles with English names.
const tanachBooks = {
  bereishit: { name: "{Bereishit|Bereishis||Bereshith}", english: "Genesis" }, shemot: { name: "{Shemot|Shemos||Shemoth}", english: "Exodus" },
  vayikra: { name: "{Vayikra|||Wayyiqra}", english: "Leviticus" }, bamidbar: { name: "Bamidbar", english: "Numbers" }, devarim: { name: "{Devarim|||Devorim}", english: "Deuteronomy" },
  yehoshua: { name: "Yehoshua", english: "Joshua" }, shoftim: { name: "Shoftim", english: "Judges" }, shmuel: { name: "Shmuel", english: "Samuel" }, melachim: { name: "{Melachim|Melochim||Melokhim}", english: "Kings" },
  yeshayahu: { name: "Yeshayahu", english: "Isaiah" }, yirmiyahu: { name: "Yirmiyahu", english: "Jeremiah" }, yechezkel: { name: "{Yechezkel|||Yehezqel}", english: "Ezekiel" },
  treiasar: { name: "{Trei Asar|Trei Osor||Trei ‘Asar}", english: "Twelve Prophets" },
  tehillim: { name: "Tehillim", english: "Psalms" }, mishlei: { name: "Mishlei", english: "Proverbs" }, iyov: { name: "Iyov", english: "Job" },
  megillot: { name: "{Megillot|Megillos||Megilloth}", english: "Scrolls" }, daniel: { name: "{Daniel|Doniel||}", english: "Daniel" }, ezra: { name: "Ezra & {Nechemyah|||Nehemyah}", english: "Ezra & Nehemiah" },
  divrei: { name: "Divrei {HaYamim|HaYomim||}", english: "Chronicles" }
};
// The short names that the banks use for each sefer: [Hebrew, English].
const tanachShort = {
  Gen: "bereishit", Exo: "shemot", Lev: "vayikra", Num: "bamidbar", Deu: "devarim", Jos: "yehoshua", Jdg: "shoftim", Isa: "yeshayahu", Jer: "yirmiyahu", Ezk: "yechezkel",
  "1Sa": ["Shmuel I", "1 Samuel"], "2Sa": ["Shmuel II", "2 Samuel"], "1Ki": ["{Melachim|Melochim||Melokhim} I", "1 Kings"], "2Ki": ["{Melachim|Melochim||Melokhim} II", "2 Kings"],
  Hos: ["Hoshea", "Hosea"], Jol: ["Yoel", "Joel"], Amo: ["{Amos|||‘Amos}", "Amos"], Oba: ["Ovadyah", "Obadiah"], Jon: ["Yonah", "Jonah"], Mic: ["Michah", "Micah"], Nam: ["{Nachum|||Nahum}", "Nahum"],
  Hab: ["{Chavakuk|||Havaquq}", "Habakkuk"], Zep: ["{Tzefanyah|||Sefanyah}", "Zephaniah"], Hag: ["{Chaggai|||Haggai}", "Haggai"], Zec: ["Zecharyah", "Zechariah"], Mal: ["Malachi", "Malachi"],
  Psa: "tehillim", Pro: "mishlei", Job: "iyov", Dan: "daniel", Rut: ["{Rut|Rus||Ruth}", "Ruth"], Lam: ["Eichah", "Lamentations"], Ecc: ["{Kohelet|Koheles||Koheleth}", "Ecclesiastes"], Est: ["Esther", "Esther"],
  Ezr: ["Ezra", "Ezra"], Neh: ["{Nechemyah|||Nehemyah}", "Nehemiah"], "1Ch": ["Divrei {HaYamim|HaYomim||} I", "1 Chronicles"], "2Ch": ["Divrei {HaYamim|HaYomim||} II", "2 Chronicles"]
};
// The parshiyos, in the order of chumash-bank.js. A mark (*) starts the next sefer.
const chumashParts = "{Bereishit|Bereishis||Bereshith}/Noach/Lech Lecha/Vayera/Chayei Sarah/{Toldot|Toldos||Toldoth}/Vayetzei/Vayishlach/Vayeshev/Miketz/Vayigash/Vayechi/*{Shemot|Shemos||Shemoth}/Va’eira/Bo/Beshalach/{Yitro|Yisro||Yithro}/Mishpatim/Terumah/Tetzaveh/{Ki Tisa|Ki Sisa||Ki Thisa}/Vayakhel/Pekudei/*Vayikra/Tzav/Shemini/Tazria/Metzora/{Acharei Mot|Acharei Mos||Acharei Moth}/Kedoshim/Emor/Behar/{Bechukotai|Bechukosai||Bechukothai}/*Bamidbar/Naso/{Beha’alotcha|Beha’aloscha||Beha’alothecha}/Shelach/Korach/{Chukat|Chukas||Chukath}/Balak/Pinchas/{Matot|Matos||Matoth}/Masei/*Devarim/{Va’etchanan|Va’eschanan||Wa’ethchanan}/Eikev/Re’eh/Shoftim/{Ki Teitzei|Ki Seitzei||Ki Thetzei}/{Ki Tavo|Ki Savo||Ki Thavo}/Nitzavim/Vayeilech/Ha’azinu/{Vezot Haberachah|Vezos Haberachah||Wezoth Haberachah}".split("/");
// The parts of Navi, in the order of navi-bank.js: the sefer, and then short name, first perek, last perek.
const naviParts = "yehoshua Jos 1 5/yehoshua Jos 6 10/yehoshua Jos 11 17/yehoshua Jos 18 24/shoftim Jdg 1 4/shoftim Jdg 5 8/shoftim Jdg 9 12/shoftim Jdg 13 18/shmuel 1Sa 1 5/shmuel 1Sa 6 10/shmuel 1Sa 11 15/shmuel 1Sa 16 20/shmuel 1Sa 21 25/shmuel 1Sa 26 31/shmuel 2Sa 1 6/shmuel 2Sa 7 12/shmuel 2Sa 14 18/shmuel 2Sa 19 24/melachim 1Ki 1 4/melachim 1Ki 5 8/melachim 1Ki 9 13/melachim 1Ki 14 18/melachim 1Ki 19 22/melachim 2Ki 1 5/melachim 2Ki 6 10/melachim 2Ki 11 16/melachim 2Ki 17 21/melachim 2Ki 22 25/yeshayahu Isa 1 9/yeshayahu Isa 10 20/yeshayahu Isa 21 30/yeshayahu Isa 31 39/yeshayahu Isa 40 48/yeshayahu Isa 49 57/yeshayahu Isa 58 66/yirmiyahu Jer 1 6/yirmiyahu Jer 7 13/yirmiyahu Jer 14 20/yirmiyahu Jer 21 27/yirmiyahu Jer 28 33/yirmiyahu Jer 34 40/yirmiyahu Jer 41 47/yirmiyahu Jer 48 52/yechezkel Ezk 1 7/yechezkel Ezk 8 15/yechezkel Ezk 17 22/yechezkel Ezk 24 30/yechezkel Ezk 31 37/yechezkel Ezk 38 43/yechezkel Ezk 44 48/treiasar Hos 5 14/treiasar Jol 1 4/treiasar Amo 1 9/treiasar Oba 1 1 Jon 1 4/treiasar Mic 1 7/treiasar Nam 1 2 Hab 1 3 Zep 1 3/treiasar Hag 1 2 Mal 1 3/treiasar Zec 1 7/treiasar Zec 8 14".split("/").map((part) => part.split(" "));
// The parts of Ketuvim, in the order of ketuvim-bank.js. Shir HaShirim is left out, because its words cannot be given word for word.
const ketuvimParts = "tehillim Psa 1 18/tehillim Psa 19 35/tehillim Psa 36 50/tehillim Psa 51 68/tehillim Psa 69 78/tehillim Psa 79 92/tehillim Psa 93 106/tehillim Psa 107 118/tehillim Psa 119 119/tehillim Psa 120 150/mishlei Pro 1 9/mishlei Pro 10 15/mishlei Pro 16 20/mishlei Pro 21 25/mishlei Pro 26 31/iyov Job 1 7/iyov Job 8 14/iyov Job 15 21/iyov Job 22 31/iyov Job 32 37/iyov Job 38 42/megillot Rut 1 4/megillot Lam 1 5/megillot Ecc 1 12/megillot Est 1 10/daniel Dan 1 1/daniel Dan 2 4/daniel Dan 5 7/daniel Dan 8 12/ezra Ezr 1 10/ezra Neh 1 7/ezra Neh 8 13/divrei 1Ch 1 9/divrei 1Ch 10 16/divrei 1Ch 17 22/divrei 1Ch 23 29/divrei 2Ch 1 7/divrei 2Ch 8 16/divrei 2Ch 17 24/divrei 2Ch 25 30/divrei 2Ch 31 36".split("/").map((part) => part.split(" "));
const rashiParts = ["How Rashi explains a word", "Rashi’s questions and proofs", "Midrash and big ideas"];
const tanachSources = {
  chumash: { label: "{Chumash||Humash|Humash}", english: "Chumash", bank: chumashBank, phrases: chumashPhrases },
  navi: { label: "Navi", english: "Prophets", bank: naviBank, phrases: naviPhrases },
  ketuvim: { label: "{Ketuvim|Kesuvim||Kethuvim}", english: "Writings", bank: ketuvimBank, phrases: ketuvimPhrases },
  rashi: { label: "Rashi", english: "Rashi", bank: rashiBank, phrases: [] },
  onkelos: { label: "Onkelos", english: "Onkelos", bank: onkelosBank, phrases: onkelosPhrases }
};
// What each unit has to pick from.
const unitSources = { chumash: ["chumash", "navi", "ketuvim", "rashi"], onkelos: ["onkelos"] };
// Every lesson that can be picked. parts: the places in the bank that its words come from. mix: "sefer" or "all" for a mixed one.
const tanachLevels = (() => {
  const levels = [];
  const add = (source, sefers) => {
    levels.push({ source, sefer: "", mix: "all", parts: tanachSources[source].bank.map((_, i) => i) });
    [...new Set(sefers)].forEach((sefer) => {
      const parts = sefers.flatMap((other, i) => (other === sefer ? [i] : []));
      if (sefer) levels.push({ source, sefer, mix: "sefer", parts });
      parts.forEach((part) => levels.push({ source, sefer, mix: "", parts: [part] }));
    });
  };
  let sefer = 0;
  const five = ["bereishit", "shemot", "vayikra", "bamidbar", "devarim"];
  const parshiyos = chumashParts.map((name) => five[name[0] === "*" ? (sefer += 1) : sefer]);
  add("chumash", parshiyos);
  add("navi", naviParts.map(([name]) => name));
  add("rashi", rashiParts.map(() => ""));
  add("onkelos", parshiyos);
  add("ketuvim", ketuvimParts.map(([name]) => name)); // New ones go last: finished lessons are saved by their place in this list.
  Object.keys(parshaQuestions).map(Number).forEach((part) => levels.push({ source: "chumash", sefer: parshiyos[part], mix: "", parts: [part], ask: true })); // Questions on the story of a parasha
  return levels;
})();
const englishNames = () => communityStyle().id === "conservative";
const seferName = (sefer) => (englishNames() ? tanachBooks[sefer].english : inBase(tanachBooks[sefer].name));
function shortName(short) {
  const book = tanachShort[short];
  return typeof book === "string" ? seferName(book) : englishNames() ? book[1] : inBase(book[0]);
}
function tanachRef(ref) {
  const [short, perek, pasuk] = ref.split(".");
  return `${shortName(short)} ${versePlace(perek, pasuk)}`;
}
const sourceName = (source) => (englishNames() ? tanachSources[source].english : inBase(tanachSources[source].label));
function tanachTitle({ source, sefer, mix, ask, parts: [part] }) {
  if (ask) return `Questions on ${inWording(chumashParts[part].replace("*", ""))}`;
  if (mix === "all") return `Mix of all ${sourceName(source)}`;
  if (mix === "sefer") return `Mix of ${seferName(sefer)}`;
  if (source === "rashi") return rashiParts[part];
  if (source === "chumash" || source === "onkelos") return inBase(chumashParts[part].replace("*", ""));
  const [, ...list] = (source === "ketuvim" ? ketuvimParts : naviParts)[part];
  const names = [];
  for (let i = 0; i < list.length; i += 3) {
    const whole = list.length > 3 || ["Jol", "Amo", "Mic", "Rut", "Lam", "Ecc", "Est", "Ezr"].includes(list[i]);
    names.push(whole ? shortName(list[i]) : `${shortName(list[i])} ${perekName(list[i + 1])}${list[i + 1] === list[i + 2] ? "" : `–${perekName(list[i + 2])}`}`);
  }
  return names.join(", ");
}
// The words of one part: [Hebrew, meaning, place, kind].
const tanachRead = new Map();
function partWords(source, part) {
  const key = `${source}${part}`;
  if (!tanachRead.has(key)) tanachRead.set(key, tanachSources[source].bank[part].split("\n").map((line) => line.split("|")));
  return tanachRead.get(key);
}
const partPhrases = (source, part) => (tanachSources[source].phrases[part] || "").split("\n").filter(Boolean).map((line) => line.split("|"));

/* ---------- Questions ---------- */
const wordKinds = { a: "Action (a verb)", n: "Noun", p: "Name" };
const kindsText = { a: "actions (verbs)", n: "nouns", p: "names" };
const tanachTypes = {
  ...wordTypes,
  phrase(deal) {
    const [phrase, blank, meanings, ref] = deal.phrases.pop();
    const words = phrase.split(" ");
    const all = meanings.split("/");
    const meaning = all[blank];
    // Wrong options have the same kind of meaning, but cannot be mixed up with the missing word.
    const kind = /\b(he|she|they|you|I|we|it|will)\b/.test(meaning) ? "a" : "n";
    const others = deal.others([[words[blank], meaning, "", kind]], 3, (word) => !words.includes(word[0]) && clusters(word[0]).length >= 3);
    const shown = all.map((item, i) => `${hebrewKey(words[i])}${item === "·" ? "" : ` ${styleMeaning(item)}`}`).join(" · ");
    return { cue: "Fill in the word", prompt: `Finish the words of ${deal.onkelos ? "Onkelos" : `the ${inWording("pasuk")}`}. The missing word means “${styleMeaning(meaning)}.”`, term: `<span class="phrase-term">${words.map((word, i) => (i === Number(blank) ? `<span class="game-blank wide" aria-label="missing word"></span>` : word)).join(" ")}</span>`, options: [words[blank], ...others.map((word) => word[0])], letters: true, note: `${shown} <span class="dikduk-source">${tanachRef(ref)}</span>` };
  },
  sort(deal) {
    const groups = Math.random() < .3 && deal.plenty("p") ? ["a", "p"] : ["a", "n"];
    const words = [...deal.take(2, (word) => word[3] === groups[0]), ...deal.others([["", "", "", groups[1]]], 2, (word) => word[3] === groups[1])];
    return { kind: "sort", cue: "Sorting", prompt: "Is it an action or not? Put each word in the right group.", term: "", options: [], groups: groups.map((key) => wordKinds[key]), items: shuffled(words).map((word) => ({ word: word[0], group: groups.indexOf(word[3]) })), note: pairNote(words) };
  },
  odd(deal) {
    const [kind, other] = shuffled(["a", "n", "p"].filter((name) => name !== "p" || deal.plenty(name)));
    const [odd] = deal.take(1, (word) => word[3] === other);
    const word = odd || deal.others([["", "", "", other]], 1, (item) => item[3] === other)[0];
    const same = deal.others([["", "", "", kind]], 3, (item) => item[3] === kind);
    return { cue: "Odd one out", prompt: `Three of these are ${kindsText[kind]}. Which one is not?`, term: "", options: [word, ...same].map((item) => item[0]), letters: true, note: pairNote([word, ...same]) };
  }
};
// Onkelos has one more type: the word of the Torah and its word in Onkelos, asked either way. word[4] is the word of the Torah.
const onkelosTypes = {
  ...tanachTypes,
  torah(deal) {
    const fits = (word) => word[4] && clusters(word[4]).length >= 2 && word[4].replace(/[^א-ת]/g, "") !== word[0].replace(/[^א-ת]/g, "");
    const [word] = deal.take(1, fits);
    const others = deal.others([word], 3, (other) => fits(other) && other[4] !== word[4]);
    const toOnkelos = Math.random() < .6;
    const [from, to] = toOnkelos ? [4, 0] : [0, 4];
    return { cue: "Onkelos and the Torah", prompt: toOnkelos ? "This is a word of the Torah. How does Onkelos say it?" : "This is a word of Onkelos. Which word of the Torah does it translate?", term: word[from], options: [word, ...others].map((item) => item[to]), letters: true, note: wordNote(word) };
  }
};
function makeTanachQuestions(index) {
  const level = tanachLevels[index];
  const { source, parts } = level;
  if (level.ask) return makeParshaQuestions(index, parts[0]);
  const words = parts.flatMap((part) => partWords(source, part));
  const bank = tanachSources[source].bank;
  // Wrong options come from the same part and from others around the sefarim, so that there are names and actions to choose from.
  const pool = source === "rashi" ? bank.flatMap((_, i) => partWords(source, i)) : [...words, ...shuffled(bank.map((_, i) => i)).slice(0, 8).flatMap((i) => partWords(source, i))];
  const phrases = (parts.length > 4 ? shuffled(parts).slice(0, 4) : parts).flatMap((part) => partPhrases(source, part));
  const deal = dealWords(words, state.tanachSeen[index] || [], pool, phrases);
  deal.onkelos = source === "onkelos";
  const made = makeWordQuestions(source === "rashi" ? wordTypes : source === "onkelos" ? onkelosTypes : tanachTypes, deal);
  state.tanachSeen = { ...state.tanachSeen, [index]: deal.seen() };
  return made;
}

/* ---------- The page to pick from ---------- */
function tanachPick() {
  const only = openUnit?.id === "onkelos";
  const { source = "chumash", sefer = "" } = only ? { source: "onkelos", sefer: state.onkelosSefer } : state.tanachPick || {};
  const sefers = [...new Set(tanachLevels.filter((level) => level.source === source && level.sefer).map((level) => level.sefer))];
  return { source, sefers, sefer: sefers.includes(sefer) ? sefer : sefers[0] || "" };
}
function openTanach(id = "chumash") {
  openUnit = courses.find((course) => course.id === id);
  activeCourse = null;
  activeView = "tanach";
  render();
}
function tanachCard(level) {
  const index = tanachLevels.indexOf(level);
  const done = levelsDone(openUnit).includes(index);
  if (level.ask) {
    const all = parshaList(level.parts[0]), seen = (state.parshaSeen[index] || []).filter((n) => all.some((item) => item.n === n)).length;
    return `<button class="tanach-card ask" data-start="${openUnit.id}" data-level="${index}"><strong>❓ ${tanachTitle(level)}</strong><span>${seen ? `${seen} of ${all.length} questions done${seen === all.length ? " ✓" : ""}` : `${all.length} questions, with the pesukim and Rashi`}</span></button>`;
  }
  const count = level.parts.reduce((sum, part) => sum + partWords(level.source, part).length, 0);
  const sample = level.mix ? "" : `<em lang="he" dir="rtl">${partWords(level.source, level.parts[0]).filter(([word]) => !word.includes(" ") && clusters(word).length > 3).slice(0, 3).map(([word]) => word).join(" · ")}</em>`;
  return `<button class="tanach-card ${level.mix ? "mix" : ""} ${done ? "done" : ""}" data-start="${openUnit.id}" data-level="${index}"><strong>${tanachTitle(level)}</strong><span>${count.toLocaleString("en")} words${done ? " · ✓ done" : ""}</span>${sample}</button>`;
}
function renderTanach() {
  document.getElementById("app-view").className = "view-wrap tanach-view";
  const { source, sefers, sefer } = tanachPick();
  const levels = tanachLevels.filter((level) => level.source === source);
  const total = (name) => tanachLevels.find((level) => level.source === name && level.mix === "all").parts.reduce((sum, part) => sum + partWords(name, part).length, 0);
  const tab = (name) => `<button class="tanach-tab" data-tanach="${name}" aria-pressed="${name === source}"><strong>${sourceName(name)}</strong><span>${total(name).toLocaleString("en")} words</span></button>`;
  return `<section class="tanach">
    <div class="unit-heading levels-heading"><div><span class="unit-kicker">PICK WHAT TO LEARN</span><h2>${openUnit.title}</h2><p>${source === "onkelos" ? `${total(source).toLocaleString("en")} words of Onkelos, by parasha. ` : ""}Every lesson has new words and different kinds of questions.</p></div><button class="guide-button" data-action="home">Back</button></div>
    ${source === "onkelos" ? "" : `<div class="tanach-tabs" role="group" aria-label="What to learn">${unitSources.chumash.map(tab).join("")}</div>`}
    ${sefers.length ? `<div class="tanach-sefers" role="group" aria-label="Sefer">${sefers.map((name) => `<button class="tanach-sefer" data-sefer="${name}" aria-pressed="${name === sefer}">${seferName(name)}</button>`).join("")}</div>` : ""}
    <div class="tanach-cards">${levels.filter((level) => !sefer || level.sefer === sefer).sort((a, b) => (b.mix ? 1 : 0) - (a.mix ? 1 : 0) || (a.mix ? 0 : a.parts[0] - b.parts[0])).map(tanachCard).join("")}</div>
    ${sefer ? `<div class="tanach-cards">${tanachCard(levels.find((level) => level.mix === "all"))}</div>` : ""}
    ${source === "rashi" ? "" : `<p class="word-credit">${source === "onkelos" ? `Text of Onkelos from <a href="https://www.sefaria.org" target="_blank" rel="noopener">Sefaria.org</a> (Metsudah, 2009), CC BY-SA. Word meanings` : "Words and meanings"} from <a href="https://STEPBible.github.io/STEPBible-Data" target="_blank" rel="noopener">STEPBible.org</a>, based on work at Tyndale House, Cambridge, CC BY 4.0</p>`}
  </section>`;
}
function handleTanachClick(target) {
  const { tanach, sefer } = target.dataset;
  if (!tanach && !sefer) return false;
  if (openUnit?.id === "onkelos") state.onkelosSefer = sefer;
  else state.tanachPick = tanach ? { ...state.tanachPick, source: tanach } : { ...tanachPick(), sefers: undefined, sefer };
  saveState();
  render();
  document.querySelector(tanach ? `[data-tanach="${tanach}"]` : `[data-sefer="${sefer}"]`)?.focus({ preventScroll: true });
  return true;
}
