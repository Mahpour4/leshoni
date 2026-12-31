// The Dikduk unit: 15 concepts, one on each level. A level opens on a page that teaches the rule, then asks questions made from
// its 50 words in dikduk-words.js. The questions go through all 50 before any word is asked about again.
// {a|b|c|d} gives the Standard, Ashkenaz, Sephardi and Teimani wording, as in the rest of the lessons.
const DIKDUK_ROUND = 10;
const dikdukSefer = ["{Bereishit|Bereishis||Bereshith}", "{Shemot|Shemos||Shemoth}", "Vayikra", "Bamidbar", "Devarim"];
const dikdukBooks = ["Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy"];
const he = (text) => `<span class="dikduk-he" lang="he" dir="rtl">${text}</span>`;
const tropHe = (text) => `<span class="dikduk-he trop-word" lang="he" dir="rtl">${text}</span>`;
const tropKey = (marks) => `<span class="trop-key">${marks.map(([mark, name]) => `<span>${tropHe(mark)} ${name}</span>`).join("")}</span>`;
const finalForm = { כ: "ך", מ: "ם", נ: "ן", פ: "ף", צ: "ץ" };
const rootText = (root) => [...root].map((letter, i) => (i === 2 ? finalForm[letter] || letter : letter)).join("־");
const plainForm = { ך: "כ", ם: "מ", ן: "נ", ף: "פ", ץ: "צ" };
const bareLetters = (word) => [...word].filter((c) => c >= "א" && c <= "ת").map((c) => plainForm[c] || c).join("");
function hasWholeRoot(word, root) {
  let at = 0;
  for (const letter of bareLetters(word)) if (letter === root[at]) at += 1;
  return at === root.length;
}
const who = {
  "1cs": "I", "2ms": "You (one man)", "3ms": "He", "3fs": "She", "1cp": "We", "2mp": "You (many)", "3cp": "They", "3mp": "They"
};
const pastSigns = {
  "1cs": "The ending תִּי means “I.”", "2ms": "The ending תָּ means “you,” speaking to one man.", "3ms": "With no ending added, the past tense means “he.”",
  "3fs": "The ending ָה on a past-tense verb means “she.”", "1cp": "The ending נוּ means “we.”", "2mp": "The ending תֶּם means “you,” speaking to many.", "3cp": "The ending וּ on a past-tense verb means “they.”"
};
const futureSigns = {
  "1cs": "The א in front means “I will.”", "2ms": "The ת in front, with nothing added at the end, is used for both “you will” (one man) and “she will.” The pasuk tells you which.",
  "3ms": "The י in front means “he will.”", "1cp": "The נ in front means “we will.”", "2mp": "The ת in front and וּ at the end mean “you will,” speaking to many.", "3mp": "The י in front and וּ at the end mean “they will.”"
};
const futureWho = { ...who, "2ms": "You (one man) or she" };
const owners = { "1cs": "my", "2ms": "your (one man)", "3ms": "his", "3fs": "her", "1cp": "our", "2mp": "your (many)", "3mp": "their" };
const ownerSigns = {
  "1cs": ["The ending ִי means “my.”", "The ending ַי means “my” when there is more than one thing."],
  "2ms": ["The ending ךָ means “your,” speaking to one man.", "The ending ֶיךָ means “your” when there is more than one thing."],
  "3ms": ["The ending וֹ (sometimes יו or הוּ) means “his.”", "The ending ָיו means “his” when there is more than one thing."],
  "3fs": ["The ending ָהּ (sometimes יהָ) means “her.”", "The ending ֶיהָ means “her” when there is more than one thing."],
  "1cp": ["The ending נוּ means “our.”", "The ending ֵינוּ means “our” when there is more than one thing."],
  "2mp": ["The ending כֶם means “your,” speaking to many.", "The ending ֵיכֶם means “your” when there is more than one thing."],
  "3mp": ["The ending ָם means “their.”", "The ending ֵיהֶם (sometimes ָם) means “their.”"]
};
const prefixes = {
  the: ["the", "הַ in front, usually with a dot in the next letter, means “the.” It becomes הָ before letters that cannot take the dot."],
  and: ["and", "וְ in front means “and.” It becomes וּ before ב, מ, פ or a letter with a shva, and can take other vowels too."],
  in: ["in / with", "בְּ in front means “in” or “with.”"],
  to: ["to / for", "לְ in front means “to” or “for.”"],
  from: ["from", "מִ in front is short for מִן, “from.” It becomes מֵ before letters that cannot take a dot."],
  like: ["like / as", "כְּ in front means “like” or “as.”"],
  ask: ["It asks a question", "הֲ in front turns the words into a question. Look for the chataf patach (it can also be הַ), and no “the.”"]
};
const binyanim = {
  q: ["Kal (Pa’al)", "It is the plain pattern: only the root, with the letters that show who and when."],
  N: ["Nif’al", "Often “was done.” Look for a נ in front in the past, or a dot in the first root letter in the future (a letter that cannot take the dot gets a longer vowel before it)."],
  p: ["Pi’el", "Often a strong or repeated action. The middle root letter has a dot, or a longer vowel before it when it cannot take one."],
  P: ["Pu’al", "The passive of Pi’el. Look for the “oo” vowel, a kubutz, under the first root letter."],
  h: ["Hif’il", "Often “made it happen.” Look for a ה in front in the past, and an “ee” or “eh” sound near the end."],
  H: ["Huf’al", "The passive of Hif’il. Look for an “oo” or {kamatz|komatz} {katan|koton||koton} sound right at the front."],
  t: ["{Hitpa’el|Hispa’el||Hithpa’el}", "Often something done to oneself or back and forth. Look for a ת after the first letter: הִתְ, יִתְ or אֶתְ."]
};
const vowels = {
  kamatz: ["{Kamatz|Komatz} {gadol|godol||godol}", "long"], tzere: ["{Tzere|Tzeirei}", "long"], chirikM: ["Chirik malei (with a yud)", "long"], cholam: ["Cholam", "long"], shuruk: ["Shuruk", "long"],
  patach: ["Patach", "short"], segol: ["Segol", "short"], chirik: ["Chirik chaser (no yud)", "short"], katan: ["{Kamatz|Komatz} {katan|koton||koton}", "short"], kubutz: ["Kubutz", "short"]
};
const vowelMixups = {
  kamatz: ["patach", "segol"], tzere: ["segol", "chirik"], chirikM: ["chirik", "tzere"], cholam: ["shuruk", "katan"], shuruk: ["cholam", "kubutz"],
  patach: ["kamatz", "segol"], segol: ["tzere", "kubutz"], chirik: ["chirikM", "tzere"], katan: ["patach", "cholam"], kubutz: ["shuruk", "segol"]
};
const dageshWhy = {
  start: "It opens the word, and ב ג ד כ פ ת take a dot at the start of a word. (After a word that ends in a vowel, they often lose it.)",
  after: "It comes right after a silent shva, which is where ב ג ד כ פ ת take a dagesh kal.",
  hei: "It comes after הַ, “the,” which doubles the letter after it.",
  min: "It stands for the missing נ of מִן.",
  vowel: "It comes right after a vowel, so the letter is doubled: it closes one syllable and opens the next."
};
const shvaWhy = {
  start: "A shva at the beginning of a word is na.", dagesh: "A shva under a letter with a dagesh chazak is na.", second: "When two shvas come together in the middle of a word, the second is na.",
  long: "A shva after a long vowel that is not stressed is na.", short: "A shva after a short vowel closes the syllable, so it is nach.", first: "When two shvas come together in the middle of a word, the first is nach.", end: "A shva at the end of a word is nach."
};
// Shvas that the authorities disagree about: why each kind is debated, and what each side says. The app does not decide between them.
const shvaDebates = {
  prefix: ["After an added בְּ, כְּ or לְ", "The word began with a shva, and adding בְּ, כְּ or לְ gave the prefix a chirik.", "The Gra and most others say <b>nach</b>, because it follows a short vowel. R’ Zalman Henna says <b>na</b>, because that chirik only stands in for a shva."],
  soft: ["The next letter has no dagesh", "It follows a short vowel, so it looks nach. But then the next letter, one of ב ג ד כ פ ת, should have a dagesh kal, and it does not.", "Most say <b>nach</b> and count these words as exceptions. R’ Zalman Henna says <b>na</b>, because the vowel before it is an extra light one."],
  shuruk: ["It follows וּ at the start", "The וּ that means “and” comes right before it.", "Many say <b>nach</b>, because this וּ stands in for a shva and does not count as long. Others say <b>na</b>, because a shuruk is a long vowel. Some go by whether the וּ has a meteg beside it."],
  twin: ["The next letter is the same", "It is under the first of two letters that are the same, after a short vowel.", "Most say <b>na</b>, so that both letters are heard. Others keep it <b>nach</b>."],
  lost: ["A dagesh chazak is missing", "After הַ or וַ this letter should have a dagesh chazak, but letters such as י, ל and מ often lose it before a shva.", "Many say <b>na</b>, as if the dagesh were still there. Others say <b>nach</b>, because it is not there and the vowel before it is short."]
};
const tropNames = {
  etnachta: "{etnachta|esnachta||ethnachta}", sof: "sof pasuk", zakef: "zakef katon", tipcha: "tipcha", revia: "revi’i", pashta: "pashta", tevir: "tevir",
  munach: "munach", mercha: "mercha", mahpach: "mahpach", darga: "darga", kadma: "kadma"
};
function genderNote(word, answer) {
  const end = bareLetters(word);
  const im = /ימ$/.test(end) || /ִם$/.test(word.normalize("NFC"));
  const ot = /ת$/.test(end);
  if (answer === "mp") return ot ? "Watch out: ־וֹת usually marks feminine words, but this one is masculine." : "The ending ־ִים usually means many, and masculine.";
  if (answer === "fp") return im ? "Watch out: ־ִים usually marks masculine words, but this one is feminine." : "The ending ־וֹת usually means many, and feminine.";
  if (answer === "fs") return /[הת]$/.test(end) ? "Words for one thing that end in ־ָה or ת are usually feminine." : "Nothing at the end shows it, but this word is feminine. This one has to be learned.";
  return "A word for one thing with no special ending is usually masculine.";
}
const pick = (table, right, count = 2) => shuffled(Object.keys(table).filter((key) => key !== right && table[key] !== table[right])).slice(0, count);
const choose = (table, right, label) => [right, ...pick(table, right)].map(label);
// Each concept: what the teaching page says, and how a word in its bank becomes a question.
const dikdukConcepts = [
  {
    id: "root", title: "Shoresh: the root", about: "Three letters that carry the meaning",
    rule: "Most words in the Torah are built on a <b>shoresh</b>, a root of three letters. The letters added around it show who, when and how many. Find the root and you know what the word is about.",
    points: ["Take off the letters added in front, such as ו, י, ת, א and נ.", "Take off the endings, such as תִּי, תָּ, נוּ and וּ.", "Weak letters (נ, י, ו, ה) can drop out or change, so sometimes you see only two letters of the root."],
    examples: [["שָׁמַרְתִּי", "I guarded. Root: שׁ־מ־ר"], ["וַיֵּלֶךְ", "and he went. Root: ה־ל־ך, with the ה dropped"]],
    ask: ([word, , , root, wrong]) => ({ prompt: "Which letters are the shoresh of this word?", options: [root, ...wrong.split(" ")].map(rootText), letters: true, note: `The shoresh is ${he(rootText(root))}.${hasWholeRoot(word, root) ? "" : " One of its letters has dropped out or changed in this form."}` }),
    tag: ([, , , root]) => he(rootText(root))
  },
  {
    id: "prefix", title: "Prefixes", about: "Little words that join the front",
    rule: "Hebrew often joins small words to the front of the next word as <b>one letter</b>. Read that letter first, then the word.",
    points: ["הַ = the", "וְ = and", "בְּ = in, with", "לְ = to, for", "מִ = from", "כְּ = like, as", "הֲ = a question. The hei that asks has a chataf patach, while the hei that means “the” has a patach and a dot after it."],
    examples: [["הַבַּיִת", "the house"], ["מִבַּיִת", "from a house"], ["הֲשֹׁמֵר", "am … the guard? (Kayin’s question)"]],
    ask: ([, , , key]) => ({ prompt: "What does the underlined letter do?", options: choose(prefixes, key, (id) => prefixes[id][0]), note: prefixes[key][1] }),
    tag: ([, , , key]) => prefixes[key][0]
  },
  {
    id: "gender", title: "Masculine, feminine, one, many", about: "{Zachar and nekevah|Zochor and nekeivoh||Zokhor and nekevoh}, {yachid|yochid||yohid} and rabim",
    rule: "Every Hebrew noun is <b>masculine or feminine</b>, and either <b>one or many</b>. The ending is your best clue, but some words break the pattern.",
    points: ["־ָה or ת at the end: usually one, feminine", "־ִים at the end: usually many, masculine", "־וֹת at the end: usually many, feminine", "Exceptions have to be learned. אָבוֹת (fathers) is masculine, and עָרִים (cities) is feminine."],
    examples: [["מִשְׁפָּחָה", "family: one, feminine"], ["בָּנִים", "sons: many, masculine"], ["נָשִׁים", "women: many, feminine"]],
    kinds: { ms: "One, masculine", fs: "One, feminine", mp: "Many, masculine", fp: "Many, feminine" },
    ask: ([word, , , key], concept) => ({ prompt: "What kind of noun is this?", options: choose(concept.kinds, key, (id) => concept.kinds[id]), note: genderNote(word, key) }),
    tag: ([, , , key], concept) => concept.kinds[key]
  },
  {
    id: "suffix", title: "Suffixes: whose is it?", about: "Endings that mean my, your, his",
    rule: "Instead of a separate word for “my” or “his,” Hebrew adds an <b>ending</b> to the thing that is owned.",
    points: ["ִי = my", "ךָ = your (one man)", "וֹ = his", "ָהּ = her, with a dot in the hei", "נוּ = our", "כֶם = your (many)", "ָם or הֶם = their", "An extra yud before the ending usually means more than one thing: בְּנוֹ is his son, and בָּנָיו is his sons."],
    examples: [["בֵּיתִי", "my house"], ["בֵּיתוֹ", "his house"], ["אֲבֹתֵינוּ", "our fathers"]],
    ask: ([, , , key, count]) => ({ prompt: "Whose is it?", options: choose(owners, key, (id) => owners[id]), note: ownerSigns[key][count === "p" ? 1 : 0] }),
    tag: ([, , , key]) => owners[key]
  },
  {
    id: "past", title: "{Avar|Ovor||Ovor}: the past", about: "The ending tells you who",
    rule: "In the <b>past tense</b>, the root comes first and the <b>ending</b> tells you who did it.",
    points: ["תִּי = I", "תָּ = you (one man)", "no ending = he", "ָה = she", "נוּ = we", "תֶּם = you (many)", "וּ = they"],
    examples: [["שָׁמַרְתִּי", "I guarded"], ["שָׁמַר", "he guarded"], ["שָׁמְרוּ", "they guarded"]],
    ask: ([, , , key]) => ({ prompt: "Who did it?", options: choose({ ...who, "3mp": who[key] }, key, (id) => who[id]), note: pastSigns[key] }),
    tag: ([, , , key]) => who[key]
  },
  {
    id: "future", title: "{Atid|Osid||Othid}: the future", about: "The first letter tells you who",
    rule: "In the <b>future tense</b>, a letter in <b>front</b> tells you who will do it. The four letters are א, י, ת and נ, often remembered as אֵיתָן.",
    points: ["א = I will", "ת = you will (one man), or she will", "י = he will", "נ = we will", "ת with וּ at the end = you will (many)", "י with וּ at the end = they will"],
    examples: [["אֶשְׁמֹר", "I will guard"], ["יִשְׁמֹר", "he will guard"], ["יִשְׁמְרוּ", "they will guard"]],
    ask: ([, , , key]) => ({ prompt: "Who will do it?", options: choose({ "1cs": 1, "2ms": 2, "3ms": 3, "1cp": 4, "2mp": 5, "3mp": 6 }, key, (id) => futureWho[id]), note: futureSigns[key] }),
    tag: ([, , , key]) => futureWho[key]
  },
  {
    id: "vav", title: "{Vav|||Waw} hahipuch", about: "The vav that flips the tense",
    rule: "A vav in front can do more than say “and.” The <b>{vav|||waw} hahipuch</b> flips a verb: future becomes past, and past becomes future.",
    points: ["וַ with a dot in the next letter, before a future form, makes it past. Before א it is וָ.", "וְ before a past form makes it future.", "Before a noun, vav just means “and.” That is the {vav|||waw} hachibur.", "Look at the vowel: וַיֹּאמֶר is “and he said,” while וְיֹאמַר is “and he will say.”"],
    examples: [["יִשְׁמֹר", "he will guard"], ["וַיִּשְׁמֹר", "and he guarded"], ["וְאָהַבְתָּ", "and you will love (from Shema)"]],
    kinds: { past: "Flips the future to past", future: "Flips the past to future", and: "Just means “and”" },
    notes: { past: "וַ (or וָ before א) in front of a future form turns it into the past.", future: "וְ in front of a past form turns it into the future.", and: "The word after the vav is a noun, so there is no tense to flip. This is a {vav|||waw} hachibur." },
    ask: ([, , , key], concept) => ({ prompt: "What does the vav do here?", options: choose(concept.kinds, key, (id) => concept.kinds[id]), note: concept.notes[key] }),
    tag: ([, , , key], concept) => concept.kinds[key]
  },
  {
    id: "binyan", title: "The seven binyanim", about: "One root, seven patterns",
    rule: "A <b>binyan</b> is a pattern that a root is poured into. The same root can mean “do,” “be done” or “make someone do,” depending on the binyan.",
    points: Object.values(binyanim).map(([name, sign]) => `<b>${name}:</b> ${sign}`),
    examples: [["אָכַל", "he ate (Kal)"], ["יֵאָכֵל", "it will be eaten (Nif’al)"], ["הִתְהַלֵּךְ", "walk about! ({Hitpa’el|Hispa’el||Hithpa’el})"]],
    ask: ([, , , key]) => ({ prompt: "Which binyan is this?", options: choose(binyanim, key, (id) => binyanim[id][0]), note: `This is ${binyanim[key][0]}. ${binyanim[key][1]}` }),
    tag: ([, , , key]) => binyanim[key][0]
  },
  {
    id: "vowel", title: "Long and short vowels", about: "{Tenuah gedolah and tenuah ketanah|Tenuoh gedoloh and tenuoh ketanoh||Tenuoh gedoloh and tenuoh ketanoh}",
    rule: "There are <b>five long vowels and five short ones</b>. You need to know which is which before you can tell a shva na from a shva nach.",
    points: ["<b>Long:</b> {kamatz|komatz} {gadol|godol||godol}, {tzere|tzeirei}, chirik with a yud, cholam, shuruk", "<b>Short:</b> patach, segol, chirik with no yud, {kamatz|komatz} {katan|koton||koton}, kubutz", "{Kamatz|Komatz} {katan|koton||koton} looks just like {kamatz|komatz} {gadol|godol||godol}. It usually comes before a silent shva in a syllable that is not stressed, as in חָכְמָה."],
    examples: [["אָב", "{kamatz|komatz} {gadol|godol||godol}: long"], ["בַּת", "patach: short"], ["חָכְמָה", "{kamatz|komatz} {katan|koton||koton} under the ח: short"]],
    ask: ([, , , key, letter]) => ({ prompt: `What is the first vowel in this word, with the ${he(letter)}?`, options: [key, ...vowelMixups[key]].map((id) => `${vowels[id][0]} · ${vowels[id][1]}`), note: `It is ${vowels[key][0]}, a ${vowels[key][1]} vowel.` }),
    tag: ([, , , key]) => `${vowels[key][0]} · ${vowels[key][1]}`
  },
  {
    id: "dagesh", title: "Dagesh kal and chazak", about: "Two jobs for one dot",
    rule: "A dot inside a letter can be a <b>dagesh kal</b>, which only makes the sound hard, or a <b>dagesh chazak</b>, which doubles the letter.",
    points: ["<b>Kal:</b> only in ב ג ד כ פ ת, at the start of a word or after a silent shva.", "<b>Chazak:</b> in almost any letter, right after a vowel.", "א, ה, ח, ע and ר almost never take a dagesh.", "A dagesh chazak often has a reason: “the” before it, a missing נ, or a binyan such as Pi’el."],
    examples: [["בַּיִת", "kal: the ב opens the word"], ["הַבַּיִת", "chazak: the ב comes after הַ"], ["מִדֹּר", "chazak: מִן lost its נ"]],
    kinds: { kal: "Dagesh kal: makes it hard", chazak: "Dagesh chazak: doubles it" },
    ask: ([, , , key, detail], concept) => ({ prompt: `What kind of dagesh is in the ${he(detail[0])}?`, options: [key, key === "kal" ? "chazak" : "kal"].map((id) => concept.kinds[id]), note: dageshWhy[detail.slice(1)] }),
    tag: ([, , , key, detail]) => `${he(detail[0])} dagesh ${key}`
  },
  {
    id: "shva", title: "Shva na and shva nach", about: "Sounded or silent",
    rule: "A <b>shva na</b> is sounded, a quick “eh” that starts a syllable. A <b>shva nach</b> is silent and closes one.",
    points: ["<b>Na:</b> at the start of a word", "<b>Na:</b> the second of two shvas in a row", "<b>Na:</b> under a letter with a dagesh chazak", "<b>Na:</b> after a long vowel that is not stressed", "<b>Nach:</b> after a short vowel, and at the end of a word", "Some shvas are debated. They are left out here and have their own level, which comes next."],
    examples: [["בְּנִי", "na: it starts the word"], ["יִשְׁמְרוּ", "the first is nach and the second is na"], ["שָׁמְרוּ", "na: it follows a long vowel"]],
    kinds: { na: "Shva na: sounded", nach: "Shva nach: silent" },
    ask: ([, , , key, detail], concept) => ({ prompt: `What kind of shva is under the ${he(detail[0])}?`, options: [key, key === "na" ? "nach" : "na"].map((id) => concept.kinds[id]), note: shvaWhy[detail.slice(1)] }),
    tag: ([, , , key, detail]) => `${he(detail[0])} shva ${key}`
  },
  {
    id: "debate", title: "Debated shvas", about: "Where the authorities disagree",
    rule: "Some shvas are <b>na</b> by one opinion and <b>nach</b> by another. The ones that seem to be in between are often called <b>shva merachef</b>, a “hovering” shva. Here you learn to spot them and to know why they are debated.",
    points: [...Object.values(shvaDebates).map(([name, why, sides]) => `<b>${name}.</b> ${why} ${sides}`), "This level does not say who is right. <b>Read the way your rebbe, teacher or community does.</b>"],
    examples: [["בִּדְבַר", "after an added בְּ"], ["וּבְנֵי", "after וּ"], ["הִנְנִי", "two of the same letter"], ["הַמְדַבֵּר", "a missing dagesh"], ["מַלְכֵי", "no dagesh in the כ"]],
    ask: ([word, , , key, letter]) => {
      // A soft letter often follows the other kinds too, so that answer is offered only where it is clearly wrong.
      const softNext = new RegExp(`${letter}[^א-ת]*\u05b0[^א-ת]*[בגדכפת]`).test(word);
      const table = Object.fromEntries(Object.entries(shvaDebates).filter(([id]) => id === key || id !== "soft" || !softNext));
      return { prompt: `Why is the shva under the ${he(letter)} debated?`, options: choose(table, key, (id) => shvaDebates[id][0]), note: `${shvaDebates[key][1]} ${shvaDebates[key][2]}` };
    },
    tag: ([, , , key, letter]) => `${he(letter)} · ${shvaDebates[key][0]}`
  },
  {
    id: "hei", title: "Mapik hei and patach {genuvah|genuvoh||genuvoh}", about: "Special endings",
    rule: "The end of a word has two things to watch for: a <b>hei with a dot</b>, and a <b>patach that is read before its letter</b>.",
    points: ["<b>Mapik hei</b> (הּ): the dot means you sound the hei. It often means “her.”", "<b>Silent hei</b> (ה): with no dot, the hei at the end is not sounded.", "<b>Patach {genuvah|genuvoh||genuvoh}:</b> a patach under a ח, ע or הּ at the very end is said before the letter: רוּחַ is {ru-ach||ru-aḥ|ru-aḥ}, not {ru-cha||ru-ḥa|ru-ḥa}."],
    examples: [["בֵּיתָהּ", "her house: sound the hei"], ["שָׁנָה", "year: silent hei"], ["רוּחַ", "wind: {ru-ach||ru-aḥ|ru-aḥ}"]],
    kinds: { genuva: "Patach {genuvah|genuvoh||genuvoh}", mapik: "Mapik hei: sounded", silent: "Silent hei" },
    notes: { genuva: "The patach under the last letter is said before that letter.", mapik: "The dot in the last hei means it is sounded. Here it means “her.”", silent: "The last hei has no dot, so it is not sounded." },
    ask: ([, , , key], concept) => ({ prompt: "What is special about the last letter?", options: choose(concept.kinds, key, (id) => concept.kinds[id]), note: concept.notes[key] }),
    tag: ([, , , key], concept) => concept.kinds[key]
  },
  {
    id: "stress", title: "Mil’el and milra", about: "Which syllable is stressed", trop: true,
    rule: "Every word has one syllable that is said more strongly. <b>Milra</b> means the last syllable, and <b>mil’el</b> means the one before it. The trop mark usually sits on the stressed syllable.",
    points: ["Most words are milra.", "The stress can change the meaning. בָּאָה is “she came” when it is mil’el ({BA-ah|BO-oh||BO-oh}) and “she is coming” when it is milra ({ba-AH|bo-OH||bo-OH}). Rashi points this out on @0.29.6@.", "{Vav|||Waw} hahipuch often moves the stress to the end: אָהַבְתָּ ({a-HAV-ta|o-HAV-to||o-HAV-to}) is “you loved,” and וְאָהַבְתָּ ({ve-a-hav-TA|ve-o-hav-TO||we-o-hav-TO}) is “you will love.”", "A few marks, such as pashta, segol and telisha, always sit at the start or end of the word, so they do not show the stress. None of the words here use them."],
    examples: [["מֶ֣לֶךְ", "mil’el: {ME-lech|||MA-lakh}"], ["דָּבָ֖ר", "milra: {da-VAR|do-VOR||do-VOR}"]],
    kinds: { milel: "Mil’el: next to last", milra: "Milra: the last one" },
    ask: ([, , , key, letter], concept) => ({ prompt: "Find the trop. Which syllable is stressed?", options: [key, key === "milel" ? "milra" : "milel"].map((id) => concept.kinds[id]), note: `The trop is on the ${he(letter)}, in the ${key === "milel" ? "syllable before the last" : "last syllable"}.` }),
    tag: ([, , , key]) => (key === "milel" ? "Mil’el" : "Milra")
  },
  {
    id: "trop", title: "Trop: join or pause", about: "The punctuation of the pasuk", trop: true,
    rule: "Trop is more than a tune. It is the <b>punctuation</b> of the Torah. Some marks join a word to the next one, and others tell you to pause.",
    points: [
      `<b>Pause (mafsik):</b> ${tropKey([["ב֑", "{etnachta|esnachta||ethnachta}"], ["ב֔", "zakef katon"], ["ב֗", "revi’i"], ["ב֖", "tipcha"], ["ב֛", "tevir"], ["ב֙", "pashta"], ["בֽ׃", "sof pasuk"]])} The biggest pauses are sof pasuk, at the end, and {etnachta|esnachta||ethnachta}, in the middle.`,
      `<b>Join ({mesharet|meshares||mesharet}):</b> ${tropKey([["ב֣", "munach"], ["ב֥", "mercha"], ["ב֤", "mahpach"], ["ב֧", "darga"], ["ב֨", "kadma"]])}`,
      "Names differ between communities, but the marks are the same."
    ],
    examples: [["בָּרָ֣א", "munach joins it to the next word"], ["אֱלֹקִ֑ים", "{etnachta|esnachta||ethnachta}: a big pause"]],
    kinds: { stop: "Pause after this word", join: "Join it to the next word" },
    ask: ([, , , key, name], concept) => ({ prompt: "What does this trop tell you to do?", options: [key, key === "stop" ? "join" : "stop"].map((id) => concept.kinds[id]), note: `This is ${tropNames[name]}, a mark that ${key === "stop" ? "separates" : "joins"}.` }),
    tag: ([, , , key, name]) => `${tropNames[name]} · ${key === "stop" ? "pause" : "join"}`
  }
];
const dikdukLevels = dikdukConcepts.map((concept) => ({
  title: concept.title,
  preview: concept.examples.slice(0, 2).map(([word]) => (concept.trop ? `<span class="trop-word">${word}</span>` : word)).join(" · ")
}));
function dikdukRef(ref) {
  const [sefer, perek, pasuk] = ref.split(".");
  return `${(communityStyle().id === "conservative" ? dikdukBooks : dikdukSefer)[sefer]} ${versePlace(perek, pasuk)}`;
}
/* ---------- The letter a question is about ---------- */
// It is underlined in the word. Concepts that ask about the whole word have nothing underlined.
function markedSpot(word, id) {
  const parts = clusters(word[0]);
  if (["prefix", "vav", "vowel"].includes(id)) return 0;
  if (id === "hei") return parts.length - 1;
  const dot = { shva: "\u05b0", debate: "\u05b0", dagesh: "\u05bc" }[id];
  return dot ? parts.findIndex((part) => part[0] === word[4][0] && part.includes(dot)) : -1;
}
function showWord(word, concept) {
  const spot = markedSpot(word, concept.id);
  const text = spot < 0 ? word[0] : clusters(word[0]).map((part, i) => (i === spot ? `<u class="asked">${part}</u>` : part)).join("");
  return concept.trop ? `<span class="trop-word">${text}</span>` : text;
}

/* ---------- Question types ---------- */
// How each concept is worded in the question types. name: an answer in words. claim: for true or false. find: for finding the word.
// same: what three words share in “odd one out.” match: what matching pairs up.
const quoted = (text) => `“${text}”`;
const dikdukWording = {
  root: { name: (key) => he(rootText(key)), claim: (n) => `the shoresh of this word is ${n}`, find: (n) => `Which word comes from the shoresh ${n}?`, match: "its shoresh" },
  prefix: { name: (key) => prefixes[key][0], claim: (n) => (n === prefixes.ask[0] ? "the underlined letter asks a question" : `the underlined letter means ${quoted(n)}`), find: (n) => (n === prefixes.ask[0] ? "In which word does the underlined letter ask a question?" : `In which word does the underlined letter mean ${quoted(n)}?`), same: "have the same kind of letter in front", match: "what its underlined letter does" },
  gender: { claim: (n) => `this noun is ${quoted(n.toLowerCase())}`, find: (n) => `Which noun is ${quoted(n.toLowerCase())}?`, same: "are the same kind of noun", match: "its kind" },
  suffix: { name: (key) => owners[key], claim: (n) => `the ending of this word means ${quoted(n)}`, find: (n) => `Which word has the ending for ${quoted(n)}?`, same: "belong to the same owner", match: "the owner in its ending" },
  past: { name: (key) => who[key], claim: (n) => `this word goes with ${quoted(n)}`, find: (n) => `Who did it? Find the word that goes with ${quoted(n)}.`, same: "go with the same person", match: "who did it" },
  future: { name: (key) => futureWho[key], claim: (n) => `this word goes with ${quoted(n)}`, find: (n) => `Who will do it? Find the word that goes with ${quoted(n)}.`, same: "go with the same person", match: "who will do it" },
  vav: { claim: (n) => `the underlined vav ${n[0].toLowerCase()}${n.slice(1)}`, find: (n) => `Which underlined vav ${n[0].toLowerCase()}${n.slice(1)}?`, same: "have a vav that does the same thing" },
  binyan: { name: (key) => binyanim[key][0], claim: (n) => `this word is in ${n}`, find: (n) => `Which word is in ${n}?`, same: "are in the same binyan", match: "its binyan" },
  vowel: { name: (key) => vowels[key].join(" · "), claim: (n) => `the vowel of the underlined letter is ${quoted(n)}`, find: (n) => `Which underlined letter has this vowel: ${quoted(n)}?`, same: "have the same vowel in the underlined letter", match: "the vowel of its underlined letter" },
  dagesh: { name: (key) => `Dagesh ${key}`, claim: (n) => `the underlined letter has a ${n.toLowerCase()}`, find: (n) => `Which underlined letter has a ${n.toLowerCase()}?`, same: "have the same kind of dagesh" },
  shva: { name: (key) => `Shva ${key}`, claim: (n) => `the underlined letter has a ${n.toLowerCase()}`, find: (n) => `Which underlined letter has a ${n.toLowerCase()}?`, same: "have the same kind of shva under the underlined letter" },
  debate: { name: (key) => shvaDebates[key][0], claim: (n) => `this is why the underlined shva is debated: ${quoted(n)}`, find: (n) => `Which underlined shva is debated for this reason: ${quoted(n)}?`, same: "have a shva that is debated for the same reason", match: "the reason its shva is debated" },
  hei: { name: (key) => ({ genuva: "Patach {genuvah|genuvoh||genuvoh}", mapik: "Mapik hei", silent: "Silent hei" })[key], claim: (n) => `this word ends with a ${n.toLowerCase()}`, find: (n) => `Which word ends with a ${n.toLowerCase()}?`, same: "end the same way" },
  stress: { name: (key) => (key === "milel" ? "Mil’el" : "Milra"), claim: (n) => `by its trop, this word is ${n.toLowerCase()}`, find: (n) => `Look at the trop. Which word is ${n.toLowerCase()}?`, same: "are stressed on the same syllable" },
  trop: { name: (key) => (key === "stop" ? "Pause" : "Join"), claim: (n) => `this trop tells you to ${n.toLowerCase()}`, find: (n) => `Which trop tells you to ${n.toLowerCase()}?`, same: "have a trop that tells you to do the same thing" }
};
const wordingOf = (concept) => dikdukWording[concept.id];
const nameOf = (concept, key) => (wordingOf(concept).name || ((id) => concept.kinds[id]))(key);
// A letter with no dagesh often follows the other debated shvas too, so that reason is only asked about in multiple choice.
const clearKey = (concept, key) => !(concept.id === "debate" && key === "soft");
const keysOf = (concept) => [...new Set(dikdukWords[concept.id].map((word) => word[3]))].filter((key) => clearKey(concept, key));
// “Fill in the letters”: the letters that show who, whose or what kind, which are left out, and the ones offered beside them.
function missingLetters(word, id) {
  const parts = clusters(word[0]);
  const bare = parts.map((part) => part[0]).join("");
  if (id === "prefix") return { from: 0, count: 1, others: [..."הובלמכ"] };
  if (id === "future") return { from: 0, count: 1, others: [..."איתנ"] };
  if (id === "past") {
    if (word[3] === "3ms") return null; // “He” has no ending.
    const count = { "1cs": 2, "2ms": bare.endsWith("תה") ? 2 : 1, "3fs": 1, "1cp": 2, "2mp": 2, "3cp": 1 }[word[3]];
    return { from: parts.length - count, count, others: ["תי", "ת", "ה", "נו", "תם", "ו"], alike: word[3] === "2ms" ? ["ת", "תה"] : [] };
  }
  if (id === "suffix") {
    const count = { "1cp": 2, "2mp": 2, "3mp": bare.endsWith("הם") ? 2 : 1 }[word[3]] || 1;
    return { from: parts.length - count, count, others: ["י", "ך", "ו", "ה", "נו", "כם", "ם"], alike: word[3] === "3mp" ? ["ם", "הם"] : [] };
  }
  return null;
}
// Which types fit a concept.
function dikdukTypesFor(concept) {
  const keys = keysOf(concept);
  const root = concept.id === "root";
  return ["choice", "truth", "find",
    ...(root || ["prefix", "future", "past", "suffix"].includes(concept.id) ? ["fill"] : []),
    ...(root || keys.length >= 4 ? ["match", "swap"] : []),
    ...(root ? [] : ["sort", "odd"]),
    ...(concept.trop ? [] : ["build"])];
}
// Deals the words of a level so that all 50 come up before any is asked about again, with the answers mixed.
function dealDikduk(concept) {
  const words = dikdukWords[concept.id];
  const all = words.map((_, i) => i);
  const kind = (i) => (concept.id === "root" ? "all" : words[i][3]);
  let seen = new Set(state.dikdukSeen[concept.id] || []);
  const used = new Set();
  function open(test) {
    if (all.every((i) => seen.has(i) || used.has(i))) seen = new Set();
    const suits = all.filter((i) => test(words[i]));
    const fits = suits.some((i) => allowedWord(words[i])) ? suits.filter((i) => allowedWord(words[i])) : suits;
    const fresh = fits.filter((i) => !used.has(i) && !seen.has(i));
    if (fresh.length) return shuffled(fresh);
    const unused = fits.filter((i) => !used.has(i));
    return shuffled(unused.length ? unused : fits);
  }
  // How much of an answer's words are left. The answer with the most left goes first, so that every lesson is a mix.
  const left = (key) => all.filter((i) => kind(i) === key && !seen.has(i) && !used.has(i)).length / all.filter((i) => kind(i) === key).length;
  function one(test = () => true) {
    const ready = open(test);
    const best = Math.max(...ready.map((i) => left(kind(i))));
    const i = ready.find((item) => left(kind(item)) === best);
    used.add(i);
    return words[i];
  }
  return {
    one,
    // Words that all have different answers.
    different(count) {
      const picked = [];
      while (picked.length < count) picked.push(one((word) => clearKey(concept, word[3]) && !picked.some((other) => other[3] === word[3])));
      return picked;
    },
    save() { state.dikdukSeen = { ...state.dikdukSeen, [concept.id]: [...new Set([...seen, ...used])] }; }
  };
}
// Other words of the bank, for wrong options. They do not count as asked.
const bankWords = (concept, count, test) => shuffled(dikdukWords[concept.id].filter((word) => test(word) && allowedWord(word))).slice(0, count);
const answerList = (concept, words) => words.map((word) => `${(concept.trop ? tropHe : he)(showWord(word, concept))} ${nameOf(concept, word[3])}`).join(" · ");
const dikdukTypes = {
  choice(deal, concept) {
    const word = deal.one();
    return { word, ...concept.ask(word, concept) };
  },
  truth(deal, concept) {
    const word = deal.one((item) => clearKey(concept, item[3]));
    const wrong = concept.id === "root" ? word[4].split(" ") : concept.id === "vowel" ? vowelMixups[word[3]] : keysOf(concept).filter((key) => nameOf(concept, key) !== nameOf(concept, word[3]));
    const right = Math.random() < .5;
    const name = nameOf(concept, right ? word[3] : shuffled(wrong)[0]);
    return { word, cue: "True or false", prompt: `True or false: ${wordingOf(concept).claim(name)}.`, options: right ? ["True", "False"] : ["False", "True"], fixed: true, note: concept.ask(word, concept).note };
  },
  find(deal, concept) {
    const word = deal.one((item) => clearKey(concept, item[3]));
    const others = bankWords(concept, 3, (item) => item[3] !== word[3] && clearKey(concept, item[3]));
    return { word, cue: "Find the word", prompt: wordingOf(concept).find(nameOf(concept, word[3])), term: "", options: [word, ...others].map((item) => showWord(item, concept)), letters: true, note: concept.ask(word, concept).note };
  },
  fill(deal, concept) {
    if (concept.id === "root") {
      const word = deal.one();
      const root = [...word[3]];
      const spot = Math.floor(Math.random() * 3);
      const wrong = shuffled([..."אבגדהוזחטיכלמנסעפצקרשת"].filter((letter) => !root.includes(letter) && !bareLetters(word[0]).includes(letter))).slice(0, 3);
      const shape = (letter) => (spot === 2 ? finalForm[letter] || letter : letter);
      const shown = [...rootText(word[3]).split("־")].map((letter, i) => (i === spot ? `<span class="game-blank" aria-label="missing letter"></span>` : letter)).join("־");
      return { word, cue: "Fill in the letters", prompt: `Which letter is missing from the shoresh? ${he(shown)}`, options: [root[spot], ...wrong].map(shape), letters: true, note: concept.ask(word, concept).note };
    }
    const word = deal.one((item) => missingLetters(item, concept.id));
    const { from, count, others, alike = [] } = missingLetters(word, concept.id);
    const parts = clusters(word[0]);
    const right = parts.slice(from, from + count).map((part) => part[0]).join("");
    const blank = `<span class="game-blank ${count > 1 ? "wide" : ""}" aria-label="missing letters"></span>`;
    const wrong = shuffled(others.filter((letters) => letters !== right && !alike.includes(letters))).slice(0, 3);
    return { word, cue: "Fill in the letters", prompt: `What is missing? The word means “${styleMeaning(word[1])}.”`, term: [...parts.slice(0, from), blank, ...parts.slice(from + count)].join(""), options: [right, ...wrong], letters: true, note: concept.ask(word, concept).note };
  },
  match(deal, concept) {
    const words = deal.different(concept.id === "root" ? 5 : Math.min(5, keysOf(concept).length));
    const places = words.map((_, i) => i);
    return { kind: "match", cue: "Matching", prompt: `Match each word to ${wordingOf(concept).match}.`, term: "", options: [], items: answerItems(concept, words), left: shuffled(places), right: shuffled(places), note: answerList(concept, words) };
  },
  swap(deal, concept) {
    const words = deal.different(4);
    const order = [0, 1, 2, 3];
    const [a, b] = shuffled(order);
    [order[a], order[b]] = [order[b], order[a]];
    return { kind: "swap", cue: "Swap", prompt: `Each word is next to ${wordingOf(concept).match}, but two of them switched places. Tap them both to swap them back.`, term: "", options: [], items: answerItems(concept, words), order, note: answerList(concept, words) };
  },
  sort(deal, concept) {
    const keys = keysOf(concept);
    const groups = keys.length <= 3 ? keys : shuffled(keys).slice(0, 2);
    // One word for each group first, and then any of them, up to four.
    const words = groups.map((key) => deal.one((word) => word[3] === key));
    while (words.length < 4) words.push(deal.one((word) => groups.includes(word[3]) && !words.includes(word)));
    return { kind: "sort", cue: "Sorting", prompt: "Put each word in the right group.", term: "", options: [], groups: groups.map((key) => nameOf(concept, key)), items: shuffled(words).map((word) => ({ word: showWord(word, concept), group: groups.indexOf(word[3]) })), note: answerList(concept, words) };
  },
  build(deal, concept) {
    const word = deal.one(canBuild);
    const parts = clusters(word[0]);
    let tiles = shuffled(parts);
    while (tiles.join("") === parts.join("") && new Set(parts).size > 1) tiles = shuffled(parts);
    return { word, kind: "build", cue: "Build the word", prompt: "Put the letters in order to make the word that means this.", term: english(styleMeaning(word[1])), options: [], answer: parts.join(""), tiles, note: concept.ask(word, concept).note };
  },
  odd(deal, concept) {
    const word = deal.one((item) => clearKey(concept, item[3]));
    const many = keysOf(concept).filter((key) => key !== word[3] && dikdukWords[concept.id].filter((item) => item[3] === key).length >= 3);
    const same = bankWords(concept, 3, ((key) => (item) => item[3] === key)(shuffled(many)[0]));
    return { cue: "Odd one out", prompt: `Three of these ${wordingOf(concept).same}. Which one is different?`, term: "", options: [word, ...same].map((item) => showWord(item, concept)), letters: true, note: answerList(concept, [word, ...same]) };
  }
};
const answerItems = (concept, words) => words.map((word) => ({ word: showWord(word, concept), answer: nameOf(concept, word[3]) }));
function makeDikdukQuestions(level) {
  const concept = dikdukConcepts[level];
  const deal = dealDikduk(concept);
  const made = planTypes(dikdukTypesFor(concept), DIKDUK_ROUND).map((type) => {
    const { word, ...question } = dikdukTypes[type](deal, concept);
    if (!word) return { correct: 0, ...question };
    const source = `<span class="dikduk-source">${(concept.trop ? tropHe : he)(showWord(word, concept))} “${styleMeaning(word[1])}” · ${dikdukRef(word[2])}</span>`;
    return { correct: 0, term: showWord(word, concept), ...question, note: `${question.note} ${source}` };
  });
  deal.save();
  return inWording(made);
}
let dikdukLevel = 0;
let dikdukFrom = "levels"; // the page that Back returns to
let dikdukReady = false; // the teaching page has been shown, so the questions can start
function openDikduk(level, from = "levels") {
  dikdukLevel = level;
  dikdukFrom = from;
  activeCourse = null;
  activeView = "dikduk";
  render();
  window.scrollTo(0, 0);
}
function dikdukCourse() { return courses.find((course) => course.id === "dikduk"); }
function renderDikduk() {
  document.getElementById("app-view").className = "view-wrap dikduk-view";
  const concept = inWording(dikdukConcepts[dikdukLevel]);
  const words = dikdukWords[concept.id];
  const course = dikdukCourse();
  const open = unitOpen(courses.indexOf(course)) && levelOpen(course, dikdukLevel);
  const show = concept.trop ? tropHe : he;
  return `<section class="dikduk">
    <div class="unit-heading levels-heading"><div><span class="unit-kicker">DIKDUK · CONCEPT ${dikdukLevel + 1} OF ${dikdukConcepts.length}</span><h2>${concept.title}</h2><p>${concept.about}</p></div><button class="guide-button" data-action="dikduk-back">Back</button></div>
    <div class="dikduk-card">
      <p class="dikduk-rule">${concept.rule}</p>
      <div class="dikduk-examples">${concept.examples.map(([word, about]) => `<div>${show(word)}<span>${about}</span></div>`).join("")}</div>
      <ul>${concept.points.map((point) => `<li>${point.replace(/@([\d.]+)@/g, (_, ref) => inWording(dikdukRef(ref)))}</li>`).join("")}</ul>
      ${open ? `<button class="check-button" data-action="dikduk-practice">Practice</button>` : `<p class="dikduk-locked">Finish the lessons before this one to practice it.</p>`}
    </div>
    <details class="dikduk-bank"><summary>See all ${words.length} words</summary><div>${words.map((word) => `<div class="dikduk-row">${show(showWord(word, concept))}<div><strong>${styleMeaning(word[1])}</strong><span>${inWording(concept.tag(word, concept))}</span><small>${inWording(dikdukRef(word[2]))}</small></div></div>`).join("")}</div></details>
    <p class="word-credit">Words and grammar from the Open Scriptures Hebrew Bible, CC BY 4.0</p>
  </section>`;
}
// The list of concepts on the Chazara page.
function dikdukBankCard() {
  const total = Object.values(dikdukWords).reduce((sum, words) => sum + words.length, 0);
  return `<div class="simple-card dikduk-list"><h2>Dikduk word bank</h2><p>${total} words from the Torah, ${dikdukConcepts.length} concepts. Open one to see its rule and its words.</p><div>${inWording(dikdukConcepts.map(({ title }) => title)).map((title, i) => `<button class="teacher-button" data-dikduk="${i}">${title}</button>`).join("")}</div></div>`;
}
function handleDikdukClick(target) {
  if (target.dataset.dikduk) openDikduk(Number(target.dataset.dikduk), "words");
  else if (target.dataset.action === "dikduk-practice") {
    dikdukReady = true;
    startLesson("dikduk", dikdukLevel);
    dikdukReady = false;
    window.scrollTo(0, 0);
  } else if (target.dataset.action === "dikduk-back") {
    if (dikdukFrom === "words") { setActiveView("words"); return true; }
    openUnit = dikdukCourse();
    activeView = "levels";
    render();
    window.scrollTo(0, 0);
  } else return false;
  return true;
}
