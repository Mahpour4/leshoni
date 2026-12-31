// The Nikud lesson. How many questions it has goes by age: 8 for the youngest group, and 4 more for each older group (ageGroups in
// app.js), so 8, 12 and 16. The questions are made fresh every time, from the vowels of grid.js and the letters of letters.js.
// Every one of the eight vowels is asked about at least once in a lesson.
// The Aleph-Beis lessons (letter-games.js) have the same number.
const FIRST_QUESTIONS = 8;
const MORE_QUESTIONS = 4;
const questionCount = () => FIRST_QUESTIONS + MORE_QUESTIONS * ageGroups.indexOf(ageRule());
// How each vowel looks, for the note after a question.
const nikudLooks = {
  kamatz: "a line with a small one under it, like a T", patach: "one straight line", tzere: "two dots side by side", segol: "three dots in a triangle",
  chirik: "one dot under the letter", cholam: "one dot on top, at the left", kubutz: "three dots in a slant", shuruk: "a {vav|||waw} with a dot in it"
};
// The older groups also learn these. They are asked about by name only, because how they sound depends on the word.
const nikudExtra = [
  { id: "shva", mark: "\u05B0", name: "{Shva|||Shewa}", look: "two dots, one above the other", from: 1 },
  { id: "chatafpatach", mark: "\u05B2", name: "{Chataf|||Hataf} Patach", look: "a {shva|||shewa} next to a patach", from: 2 },
  { id: "chatafsegol", mark: "\u05B1", name: "{Chataf|||Hataf} Segol", look: "a {shva|||shewa} next to a segol", from: 2 },
  { id: "chatafkamatz", mark: "\u05B3", name: "{Chataf Kamatz|Chataf Komatz||Hataf Kamatz}", look: "a {shva|||shewa} next to a {kamatz|komatz}", from: 2 }
];
function makeNikudQuestions() {
  const age = ageGroups.indexOf(ageRule());
  const vowels = inWording(gridVowelText.map((vowel) => ({ ...vowel, look: nikudLooks[vowel.id] })));
  const extra = inWording(nikudExtra.filter((vowel) => age >= vowel.from));
  // A cholam next to the dot of a shin or a sin is hard to see, and a second vav is hard to read.
  const letters = letterLevels.flatMap((level) => level.letters).filter((letter) => !/[וךםןףץ]|[\u05C1\u05C2]/.test(letter.ch));
  const voiced = letters.filter((letter) => letter.sound);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const quiet = pick(letters);
  const show = (text) => `<span class="note-letter" lang="he">${text}</span>`;
  const about = (vowel, letter) => `${show(letter.ch + vowel.mark)} ${vowel.name} is ${vowel.look}.${vowel.sound ? ` It says “${vowel.sound}.”` : ""}`;
  // For Teimanim a segol says a short “a,” like a patach, so those two are never offered against each other by sound.
  const heard = ({ sound }) => (sound === "a" ? "ah" : sound);
  const sameSound = (x, y) => heard(x) === heard(y);
  // Vowels to offer as wrong answers. bySound: only ones that sound different, from the answer and from each other.
  const others = (vowel, count, bySound, list = vowels) => shuffled(list).reduce((kept, item) => (item.id === vowel.id || kept.length === count || (bySound && [vowel, ...kept].some((one) => sameSound(one, item))) ? kept : [...kept, item]), []);
  const say = (letter, vowel) => `${letter.sound}${vowel.sound}`;
  const all = [...vowels, ...extra];
  const kinds = {
    name(vowel) {
      const letter = pick(letters);
      return { prompt: "What is the name of this vowel?", term: letter.ch + vowel.mark, options: [vowel, ...others(vowel, 3, false, all)].map((item) => item.name), note: about(vowel, letter) };
    },
    find(vowel) {
      const letter = pick(letters);
      return { prompt: `Which one has a ${vowel.name}?`, term: vowel.name, options: [vowel, ...others(vowel, 3, false, all)].map((item) => letter.ch + item.mark), letters: true, note: about(vowel, letter) };
    },
    sound(vowel) {
      const letter = pick(letters);
      return { prompt: "What sound does this vowel make?", term: letter.ch + vowel.mark, options: [vowel, ...others(vowel, 3, true)].map((item) => `“${item.sound}”`), note: about(vowel, letter) };
    },
    say(vowel) {
      const letter = pick(voiced);
      return { prompt: `Which one says “${say(letter, vowel)}”?`, term: `“${say(letter, vowel)}”`, options: [vowel, ...others(vowel, 3, true)].map((item) => letter.ch + item.mark), letters: true, note: about(vowel, letter) };
    },
    // Two letters together. The wrong answers have the same letters with other vowels.
    blend(vowel) {
      const [one, two] = shuffled(voiced);
      const second = pick(others(vowel, 3, true));
      const [a, b, c] = [...others(vowel, 3, true)];
      const pairs = [[vowel, second], [second, vowel], [a, second], [vowel, [a, b, c].find((item) => !sameSound(item, second))]];
      const texts = new Map(pairs.map(([x, y]) => [`${say(one, x)}-${say(two, y)}`, one.ch + x.mark + two.ch + y.mark]));
      const read = `${say(one, vowel)}-${say(two, second)}`;
      return { prompt: `Which one says “${read}”?`, term: `“${read}”`, options: [...texts.values()], letters: true, note: `${show(pairs[0].map((item, i) => [one, two][i].ch + item.mark).join(""))} ${vowel.name}, then ${second.name}.` };
    },
    // A vowel inside a word. The letter it belongs to is underlined.
    word(vowel) {
      const fits = shuffled(keriahSets.early.flatMap((level) => level.words)).find(([word]) => !word.includes(" ") && nikudSpot(word, vowel) >= 0);
      if (!fits) return kinds.name(vowel);
      const [word, meaning] = fits;
      const spot = nikudSpot(word, vowel);
      const parts = clusters(word);
      const letter = parts[spot][0];
      return { prompt: `Which vowel does the underlined ${letter} have?`, term: parts.map((part, i) => (i === spot ? `<u class="asked">${part}</u>` : part)).join(""), options: [vowel, ...others(vowel, 3, false, all)].map((item) => item.name), note: `${vowel.name} is ${vowel.look}. ${show(word)}${meaning ? ` means “${styleMeaning(meaning)}.”` : ""}` };
    }
  };
  const count = questionCount();
  // Every vowel first, then the older groups' own ones, and then vowels again until there are enough.
  const asked = [...shuffled(vowels), ...shuffled([...extra, ...vowels]).sort((a, b) => (extra.includes(b) ? 1 : 0) - (extra.includes(a) ? 1 : 0))].slice(0, count);
  const easy = ["name", "find", "sound", "say"];
  const plan = age === 0 ? [...easy, ...easy] : [...easy, ...easy, "word", "blend", ...(age > 1 ? ["word", "blend", "word", "blend", "blend"] : []), "word", "blend"].slice(0, count);
  const turns = [...shuffled(plan.slice(0, 8)), ...plan.slice(8)];
  const seen = new Set();
  return asked.map((vowel, i) => {
    // The extra ones have no fixed sound, so they are asked about by name.
    const kind = vowel.sound ? turns[i] || pick(easy) : ["name", "find", "word"][i % 3];
    // The same question does not come up twice in a lesson.
    let question = kinds[kind](vowel);
    for (let tries = 0; tries < 20 && seen.has(question.prompt + question.term); tries += 1) question = kinds[tries < 10 ? kind : "name"](vowel);
    seen.add(question.prompt + question.term);
    return { correct: 0, ...question };
  });
}
// Where a vowel stands in a word, or -1. A letter that has two signs, and a vav that is the vowel itself, are not counted.
function nikudSpot(word, vowel) {
  if (vowel.id === "shuruk") return -1;
  const parts = clusters(word);
  return parts.findIndex((part, i) => part[0] !== "ו" && part.includes(vowel.mark) && part.replace(/[^\u05B0-\u05BB]/g, "").length === 1 && !(parts[i + 1] || "").startsWith("ו\u05B9") && i < parts.length - (vowel.id === "shva" ? 1 : 0));
}
