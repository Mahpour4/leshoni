/* ---------- Reading without nekudos ---------- */
// An extra step of Modern Hebrew from Lesson 4 on. Everyday Hebrew is written without nekudos, so readers use the ו and י, and the rest of the sentence.
const readingTips = [
  ["A ו is often a vowel", "Between two letters, ו is usually “oh” or “oo”: שולחן is shulchan, בוקר is boker. At the start of a word it is “and.”"],
  ["A י is often “ee”", "In the middle of a word, י is usually “ee”: שיר is shir, סיפור is sipur. Two together, יי, are a real “y” sound."],
  ["Take off the small letters", "ה, ו, ב, ל, מ, ש and כ at the front are often “the,” “and,” “in,” “to,” “from,” “that” and “like.” Take them off and look for a word you know: ובבית is ו + ב + בית."],
  ["Look at the end", "ים and ות mean more than one. תי at the end is “I did”: כתבתי. ה at the end is often a feminine word: גדולה."],
  ["Let the sentence help", "Many words look the same without nekudos. Read to the end, then go back: which word makes sense there?"]
];
// sentence | the word that can be read in more than one way | meaning of the sentence | the right reading=meaning | other readings=meaning
const readingLookalikes = `אני קורא ספר מעניין|ספר|I am reading an interesting book|סֵפֶר=book|סַפָּר=barber|סָפַר=counted
הספר קיצר לי את השיער|הספר|The barber cut my hair|הַסַּפָּר=the barber|הַסֵּפֶר=the book
דני ספר עד עשר|ספר|Danny counted to ten|סָפַר=counted|סֵפֶר=book|סַפָּר=barber
הוסף שמן לסלט|שמן|Add oil to the salad|שֶׁמֶן=oil|שָׁמֵן=fat
החתול שלנו שמן מאוד|שמן|Our cat is very fat|שָׁמֵן=fat|שֶׁמֶן=oil
אני אוכל תפוח|אוכל|I am eating an apple|אוֹכֵל=eating|אֹכֶל=food|אוּכַל=I will be able
יש אוכל במקרר|אוכל|There is food in the refrigerator|אֹכֶל=food|אוֹכֵל=eating|אוּכַל=I will be able
מחר אוכל לעזור לך|אוכל|Tomorrow I will be able to help you|אוּכַל=I will be able|אֹכֶל=food|אוֹכֵל=eating
הדוד שלי גר בחיפה|הדוד|My uncle lives in Haifa|הַדּוֹד=the uncle|הַדּוּד=the water heater
הדוד לא מחמם את המים|הדוד|The water heater is not heating the water|הַדּוּד=the water heater|הַדּוֹד=the uncle
הוא כתב מכתב לסבא|כתב|He wrote a letter to Grandfather|כָּתַב=wrote|כַּתָּב=reporter|כְּתָב=handwriting
יש לך כתב יפה|כתב|You have nice handwriting|כְּתָב=handwriting|כָּתַב=wrote|כַּתָּב=reporter
הכתב שאל את ראש העיר שאלה|הכתב|The reporter asked the mayor a question|הַכַּתָּב=the reporter|הַכְּתָב=the handwriting
אם ירד גשם נישאר בבית|אם|If it rains we will stay home|אִם=if|אֵם=mother
את רוצה לבוא, רבקה?|את|Do you want to come, Rivka?|אַתְּ=you|אֶת=(no English word)
הלכתי עם אבא לחנות|עם|I went with Father to the store|עִם=with|עַם=nation
אנחנו עם אחד|עם|We are one nation|עַם=nation|עִם=with
הוא גר שם שלוש שנים|שם|He has lived there three years|שָׁם=there|שֵׁם=name|שָׂם=put
הוא שם את הכוס על השולחן|שם|He put the cup on the table|שָׂם=put|שָׁם=there|שֵׁם=name
מצאנו שם יפה לחתול|שם|We found a nice name for the cat|שֵׁם=name|שָׁם=there|שָׂם=put
השבוע עבר מהר|עבר|The week passed quickly|עָבַר=passed|עָבָר=past
אכלתי משמש מתוק|משמש|I ate a sweet apricot|מִשְׁמֵשׁ=apricot|מְשַׁמֵּשׁ=is used
החדר משמש כספרייה|משמש|The room is used as a library|מְשַׁמֵּשׁ=is used|מִשְׁמֵשׁ=apricot
סבא בנה את הבית הזה|בנה|Grandfather built this house|בָּנָה=built|בְּנָהּ=her son
הוא הרים את התיק|הרים|He lifted the bag|הֵרִים=lifted|הָרִים=mountains
ראינו הרים גבוהים|הרים|We saw high mountains|הָרִים=mountains|הֵרִים=lifted
שנה טובה לכולם|שנה|A good year to everyone|שָׁנָה=year|שֵׁנָה=sleep
המורה לימדה אותנו שיר|המורה|The teacher (feminine) taught us a song|הַמּוֹרָה=the teacher, feminine|הַמּוֹרֶה=the teacher, masculine
המורה לימד אותנו חשבון|המורה|The teacher (masculine) taught us math|הַמּוֹרֶה=the teacher, masculine|הַמּוֹרָה=the teacher, feminine
הבית הזה ישן מאוד|ישן|This house is very old|יָשָׁן=old|יָשֵׁן=sleeping
אבא ישן עכשיו|ישן|Father is sleeping now|יָשֵׁן=sleeping|יָשָׁן=old
קנינו רכב חדש|רכב|We bought a new car|רֶכֶב=car|רָכַב=rode
הוא רכב על סוס|רכב|He rode a horse|רָכַב=rode|רֶכֶב=car
אמרת דבר חשוב|דבר|You said an important thing|דָּבָר=thing|דַּבֵּר=speak!
דבר לאט, בבקשה|דבר|Speak slowly, please|דַּבֵּר=speak!|דָּבָר=thing`.split("\n").map((line) => {
  const [sentence, word, meaning, ...readings] = line.split("|");
  return { sentence, word, meaning, readings: readings.map((item) => item.split("=")) };
});
function readingLesson(grade) {
  const units = modernCourses.slice(Math.max(0, grade - 2), grade + 1).flatMap((course) => course.units);
  const words = units.flatMap((unit) => unit.words).filter((word) => allowedWord(word) && !word[0].includes(" ") && clusters(word[0]).length >= 3);
  const lines = linesOf(units).filter(([he]) => tokensOf(he).length >= 3);
  // Lookalikes come up in turn, and start again after all of them have.
  let seen = state.dictionarySeen.reading || [];
  if (readingLookalikes.length - seen.length < 5) seen = [];
  const picked = shuffled(readingLookalikes.map((_, i) => i).filter((i) => !seen.includes(i))).slice(0, 5);
  state.dictionarySeen = { ...state.dictionarySeen, reading: [...seen, ...picked] };
  const lookalike = ({ sentence, word, meaning, readings }) => ({
    cue: "Let the sentence help", prompt: `Here, how do you read <b lang="he" dir="rtl">${word}</b>?`, term: heLine(sentence.split(" ").map((item) => (item.replace(/[,?]/g, "") === word ? `<u class="asked">${item}</u>` : item)).join(" ")),
    options: readings.map(([reading, says]) => `${hebrewKey(reading)} ${says}`), note: `${hebrewKey(readings[0][0])} ${readings[0][1]}. ${meaning}.`
  });
  const near = (word) => shuffled(words.filter((other, i) => other[0] !== word[0] && !tooClose(other[1], word[1]) && words.findIndex((same) => same[0] === other[0]) === i)).sort((a, b) => Math.abs(everyday(a[0]).length - everyday(word[0]).length) - Math.abs(everyday(b[0]).length - everyday(word[0]).length)).slice(0, 3);
  const dealt = shuffled(words);
  const pair = (word) => ({ cue: "Find it with nekudos", prompt: "Which one is the same word?", term: everyday(word[0]), options: [word, ...near(word)].map((item) => item[0]), letters: true, note: wordNote(word) });
  const mean = (word) => ({ cue: "Read it without nekudos", prompt: "What does this word mean?", term: everyday(word[0]), options: [word, ...near(word)].map(meaningOf), note: wordNote(word) });
  const line = (item) => ({ ...sentenceTypes.choice(item, lines), cue: "Read it without nekudos", term: heLine(everydayLine(item[0])) });
  const read = shuffled(lines), [title, explain] = readingTips[(levelsDone(modernCourses[grade]).includes(READ_LEVEL) ? Math.floor(Math.random() * readingTips.length) : grade - 3) % readingTips.length];
  const made = [pair(dealt[0]), mean(dealt[1]), lookalike(readingLookalikes[picked[0]]), line(read[0]), lookalike(readingLookalikes[picked[1]]), pair(dealt[2]), lookalike(readingLookalikes[picked[2]]), mean(dealt[3]), line(read[1]), lookalike(readingLookalikes[picked[3]]), line(read[2]), lookalike(readingLookalikes[picked[4]])];
  return [
    passive("learn", { cue: "Reading without nekudos", prompt: title, explain, lines: dealt.slice(4, 7).map((word) => [`${everyday(word[0])} ← ${word[0]}`, meaningOf(word)]) }),
    ...made.map((question) => ({ correct: 0, ...question })),
    passive("aloud", { cue: "Read out loud", prompt: "Read each line, then tap it to check", lines: read.slice(3, 7) })
  ];
}
// A whole line in everyday spelling, with its marks.
const everydayLine = (text) => text.split(" ").map((word) => word.replace(/[\u05d0-\u05ea][\u0591-\u05c7\u05d0-\u05ea]*/g, everyday)).join(" ");
const aloudBoard = (question) => `<ol class="talk aloud">${question.lines.map(([he, en], i) => (game.said?.includes(i) ? `<li><b lang="he" dir="rtl">${he}</b><span>${en}</span>${sayButton(he)}</li>` : `<li><button class="talk-cover" data-game="y${i}"><b lang="he" dir="rtl">${everydayLine(he)}</b><em>Read it, then tap to check</em></button></li>`)).join("")}</ol>`;
