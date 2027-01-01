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
// Sentences and paragraphs in everyday Hebrew, with some of the words in English. The learner picks the Hebrew word from a list, and it
// goes into the text. The sentences are the ones above. The paragraphs are the stories of typing-stories.js, which have the meaning of every
// word: four for each lesson, from the first stories to college level, two each time.
const bareWord = (he) => he.replace(/[^א-ת״׳'"]/g, "");
const bareMeaning = (en) => en.replace(/[.,;:?!]+$/, "").trim();
const littleWords = new Set("i he she it we they you the a an and or but of to in on at is are was were be not no this that these those with for from as by there here who what which his her its my our your their him them me us one so if then than also only very more all into out up had has have did do does will would can could".split(" "));
function readingLesson(grade) {
  const step = grade - 3;
  const stories = nextTurn(`read-${grade}`, typingStories.slice(Math.min(step * 4, typingStories.length - 5), step * 4 + 5), 2);
  const near = typingStories.slice(Math.max(0, step * 4 - 6), step * 4 + 10).flatMap((story) => story.words).map(([he, en]) => [bareWord(he), bareMeaning(en)]).filter(wholeWord);
  const sentences = nextTurn("read-sentences", readingLookalikes.filter(({ readings }) => !/[(!]/.test(readings[0][1])), 4);
  const tip = shuffled(readingTips)[0];
  const made = sentences.map(({ sentence, word, meaning, readings }, i) => {
    const [reading, says] = readings[0], english = says.replace(/, (feminine|masculine)$/, ""), words = sentence.split(" "), spot = words.findIndex((item) => item.replace(/[,?]/g, "") === word);
    return gapQuestion({ words: words.map((item) => [item, ""]), gaps: [spot], at: 0, english, answer: word, near, cue: "A sentence", note: `${hebrewKey(reading)} ${english} · ${meaning}.${i ? "" : `<span class="whole-english"><strong>${tip[0]}.</strong> ${tip[1]}</span>`}` });
  });
  stories.forEach((story) => {
    const gaps = pickGaps(story, grade < 7 ? 5 : 6);
    gaps.forEach((spot, at) => {
      const [he, en] = story.words[spot], answer = bareWord(he), english = bareMeaning(en);
      made.push(gapQuestion({ words: story.words, gaps, at, english, answer, near, cue: `${story.title} · ${at + 1} of ${gaps.length}`, note: `${hebrewKey(answer)} ${english}${at === gaps.length - 1 ? `<span class="whole-english"><strong>${story.title}.</strong> ${story.english}</span>` : ""}` }));
    });
  });
  return made;
}
// A word that can be asked about: not a small word, and with a clear meaning.
const wholeWord = ([he, en]) => he.length > 2 && !/[()]/.test(en) && en.split(" ").some((word) => word.length > 2 && !littleWords.has(word.toLowerCase())) && !/^[A-Z]/.test(en) && allowedMeaning(en, he);
// The words that are in English, spread over the whole story.
function pickGaps({ words }, count) {
  const plain = words.map(([he, en]) => [bareWord(he), bareMeaning(en)]);
  const once = plain.map((word, i) => i).filter((i) => wholeWord(plain[i]) && plain.filter(([he]) => he === plain[i][0]).length === 1);
  const gaps = [];
  for (let n = 0; n < count; n += 1) {
    const part = once.filter((i) => i >= (words.length * n) / count && i < (words.length * (n + 1)) / count && gaps.every((other) => Math.abs(other - i) > 1 && !tooClose(plain[other][1], plain[i][1])));
    if (part.length) gaps.push(shuffled(part)[0]);
  }
  return gaps;
}
// The wrong words are of the same sort when there are some: the same small word in front (“in the,” “and”), and about the same length.
function gapQuestion({ words, gaps, at, english, answer, near, cue, note }) {
  const front = (en) => (littleWords.has(en.split(" ")[0].toLowerCase()) ? en.split(" ").slice(0, -1).join(" ") : "");
  const inText = new Set(words.map(([he]) => bareWord(he)));
  const far = ([he, en]) => (front(en) === front(english) ? 0 : 4) + (he.slice(-1) === answer.slice(-1) ? 0 : 1) + Math.min(3, Math.abs(he.length - answer.length));
  const options = [answer], says = [english];
  shuffled(near).map((word) => [far(word), word]).sort((a, b) => a[0] - b[0]).forEach(([, [he, en]]) => {
    if (options.length < 4 && !options.includes(he) && !inText.has(he) && says.every((other) => !tooClose(other, en) && other !== en)) { options.push(he); says.push(en); }
  });
  return { correct: 0, cue, prompt: `Which Hebrew word is “${english}”?`, term: "", options, letters: true, text: { words, gaps, at, english }, note };
}
// The text with its English words. The one that is asked about is lit, and the ones before it are in Hebrew already.
function textWithGaps({ words, gaps, at, english }) {
  return `<p class="in-hebrew fit-box" lang="he" dir="rtl">${words.map(([he, en], i) => {
    const gap = gaps.indexOf(i), marks = he.replace(/^[^.,;:?!]*/, "");
    if (gap < 0) return escapeText(he);
    if (gap < at || (gap === at && answered)) return `<b class="filled ${gap === at ? "now" : ""}">${escapeText(he)}</b>`;
    return `<bdi class="gap ${gap === at ? "now" : ""}" lang="en" dir="ltr">${en ? bareMeaning(en) : english}</bdi>${marks}`;
  }).join(" ")}</p>`;
}
// A whole line in everyday spelling, with its marks.
const everydayLine = (text) => text.split(" ").map((word) => word.replace(/[\u05d0-\u05ea][\u0591-\u05c7\u05d0-\u05ea]*/g, everyday)).join(" ");
