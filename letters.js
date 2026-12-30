// The Aleph-Beis unit: every letter, split into levels. Questions are made fresh from this list each time a level is played.
// like: letters that look similar, which are offered as wrong answers once they have been taught.
const letterLevels = [
  { title: "Aleph to Dalet", letters: [
    { ch: "א", name: "Aleph", sound: "", like: "", note: "It is silent and takes the sound of its vowel." },
    { ch: "בּ", name: "Bet", sound: "b", like: "ב", note: "The dot inside gives it a “b” sound. Without the dot it is Vet." },
    { ch: "ב", name: "Vet", sound: "v", like: "בּ", note: "It has no dot, so it sounds like “v.” With a dot inside it is Bet." },
    { ch: "ג", name: "Gimel", sound: "g", like: "נ", note: "It sounds like the “g” in “go.”" },
    { ch: "ד", name: "Dalet", sound: "d", like: "ר", note: "It sounds like “d.” Look for the sharp corner at the top right." }
  ] },
  { title: "Hei to Yud", letters: [
    { ch: "ה", name: "Hei", sound: "h", like: "ח", note: "It sounds like “h.” The left leg does not touch the top." },
    { ch: "ו", name: "Vav", sound: "v", like: "ז י", note: "It is a straight line that sounds like “v.”" },
    { ch: "ז", name: "Zayin", sound: "z", like: "ו", note: "It sounds like “z.” Its top sticks out on both sides." },
    { ch: "ח", name: "Chet", sound: "ch", like: "ה", note: "It makes a “ch” sound from the throat. Both legs touch the top." },
    { ch: "ט", name: "Tet", sound: "t", like: "", note: "It sounds like “t” and is open at the top." },
    { ch: "י", name: "Yud", sound: "y", like: "ו", note: "It is the smallest letter and sounds like “y.”" }
  ] },
  { title: "Kaf to Samech", letters: [
    { ch: "כּ", name: "Kaf", sound: "k", like: "כ בּ", note: "The dot inside gives it a “k” sound. Without the dot it is Chaf." },
    { ch: "כ", name: "Chaf", sound: "ch", like: "כּ ב", note: "It has no dot, so it makes a “ch” sound from the throat." },
    { ch: "ל", name: "Lamed", sound: "l", like: "", note: "It is the tallest letter and sounds like “l.”" },
    { ch: "מ", name: "Mem", sound: "m", like: "ט", note: "It sounds like “m” and has a small opening at the bottom." },
    { ch: "נ", name: "Nun", sound: "n", like: "ג", note: "It sounds like “n.”" },
    { ch: "ס", name: "Samech", sound: "s", like: "ט", note: "It is a closed, round letter that sounds like “s.”" }
  ] },
  { title: "Ayin to Resh", letters: [
    { ch: "ע", name: "Ayin", sound: "", like: "צ", note: "Like Aleph, it is usually silent today and takes the sound of its vowel." },
    { ch: "פּ", name: "Pei", sound: "p", like: "פ כּ", note: "The dot inside gives it a “p” sound. Without the dot it is Fei." },
    { ch: "פ", name: "Fei", sound: "f", like: "פּ כ", note: "It has no dot, so it sounds like “f.”" },
    { ch: "צ", name: "Tzadi", sound: "tz", like: "ע", note: "It sounds like the “ts” in “cats.”" },
    { ch: "ק", name: "Kuf", sound: "k", like: "ה", note: "It sounds like “k,” and its leg drops below the line." },
    { ch: "ר", name: "Resh", sound: "r", like: "ד", note: "It sounds like “r.” Its corner is round, while Dalet’s is sharp." }
  ] },
  { title: "Shin, Tav & final letters", letters: [
    { ch: "שׁ", name: "Shin", sound: "sh", like: "שׂ", note: "The dot on the right gives it a “sh” sound." },
    { ch: "שׂ", name: "Sin", sound: "s", like: "שׁ", note: "The dot on the left gives it an “s” sound." },
    { ch: "תּ", name: "Tav", sound: "t", like: "ח", note: "It sounds like “t” and is the last letter of the alphabet." },
    { ch: "ך", name: "Final Chaf", sound: "", like: "ן ר", note: "This is how Chaf looks at the end of a word." },
    { ch: "ם", name: "Final Mem", sound: "", like: "ס", note: "This is how Mem looks at the end of a word. It is square and closed." },
    { ch: "ן", name: "Final Nun", sound: "", like: "ו ך", note: "This is how Nun looks at the end of a word. It drops below the line." },
    { ch: "ף", name: "Final Fei", sound: "", like: "ץ", note: "This is how Fei looks at the end of a word." },
    { ch: "ץ", name: "Final Tzadi", sound: "", like: "ף", note: "This is how Tzadi looks at the end of a word." }
  ] }
];

function shuffled(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// One question per letter in the level. Wrong answers come only from letters already taught.
function makeLetterQuestions(levelIndex) {
  const taught = letterLevels.slice(0, levelIndex + 1).flatMap((level) => level.letters);
  return shuffled(letterLevels[levelIndex].letters).map((letter) => {
    const kinds = letter.sound ? ["name", "find", "sound"] : ["name", "find"];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    const others = shuffled(taught.filter((other) => other !== letter && (kind !== "sound" || other.sound !== letter.sound)));
    const lookalikes = letter.like.split(" ");
    const wrong = [...others.filter((other) => lookalikes.includes(other.ch)).slice(0, 1), ...others.filter((other) => !lookalikes.includes(other.ch))].slice(0, 2);
    const shown = kind === "name" ? "name" : "ch";
    return {
      prompt: kind === "name" ? "What is the name of this letter?" : kind === "find" ? `Which letter is ${letter.name}?` : `Which letter makes the “${letter.sound}” sound?`,
      term: kind === "name" ? letter.ch : kind === "find" ? letter.name : letter.sound,
      options: [letter[shown], ...wrong.map((other) => other[shown])],
      correct: 0,
      letters: kind !== "name",
      note: `<span class='note-letter' lang='he'>${letter.ch}</span> is ${letter.name}. ${letter.note}`
    };
  });
}
