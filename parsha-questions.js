// Questions about the story of a parasha, by its place in chumashParts (tanach.js). They come from the questions folder.
// Noach: questions/noach_questions.csv, 81 of its 85 questions. The owner asked for no open-ended ones, so the 4 for discussion are left out.
// The wrong answers were written for the app. The answers were compared with the pesukim and with Rashi.
// Each line: number in the CSV | age (1: everyone, 2: 8 and older, 3: 13 and older) | source | question | right answer | three wrong answers | more about it | Hebrew.
// source: p, r (Rashi) or t (in the words given), and then the place. A ! after the age leaves the question out when the tznius rules are on.
// A word in [ ] is written in each community's way (parshaTerms below). Names follow community.js, so write Yefet, Kenaan, Hashem.
// Match questions have “a = b” pairs, with / between them, and no wrong answers.
const parshaQuestions = { 1: `
1|1|p Gen.6.9|Which three things does the Torah say about Noach when it introduces him?|He was righteous, he was wholehearted, and he walked with Hashem|He was strong, he was tall, and he was rich|He was a king, a judge and a teacher|He was old, he was quiet, and he lived alone||אִישׁ צַדִּיק תָּמִים
2|2|r Gen.6.9|Rashi brings two ways to read this word about Noach. What are they?|As praise, and as criticism|As his age, and as his name|As a promise, and as a warning|As a question, and as an answer|Praise: even among wicked people he was righteous. Criticism: next to Avraham he would not have stood out.|בְּדֹרֹתָיו
3|1|p Gen.6.10|Who were Noach’s three sons?|Shem, Cham and Yefet|Avram, Nachor and Haran|Kayin, Hevel and Shet|Reuven, Shimon and Levi||
4|3|t Rashi on Gen.4.22|Who was Noach’s wife, according to the Midrash?|Na’amah, the sister of Tuval-Kayin|Adah, the wife of Lemech|Milkah, the daughter of Haran|Yiskah, the daughter of Haran||
5|2|p Gen.9.28|Noach lived to be 950. How many of those years came after the [flood]?|350 years|120 years|600 years|40 years|He was 600 when it began.|
6|2!|r Gen.6.11|“The earth was corrupted.” Which sins does Rashi say this hints to?|Immorality and [idols]|Laziness and waste|Pride, jealousy and too much honor|Lying and gossip||וַתִּשָּׁחֵת הָאָרֶץ
7|1|r Gen.6.11|What does this word mean in the story of Noach’s generation?|Robbery|Hunger|Anger|Darkness||חָמָס
8|2|r Gen.6.13|Which sin finally sealed the decree against that generation?|Robbery|Lying|Laziness|Pride||
9|1|p Gen.6.14|What kind of wood was the [ark] made of?|Gofer wood|Cedar wood|Olive wood|Acacia wood||עֲצֵי גֹפֶר
10|3|r Gen.6.14|Why was gofer wood a fitting choice, according to Rashi?|Its name is like gofris, the sulfur of their punishment|It is the lightest wood of all, so it floats the best|It grew next to Noach’s home|It was the wood that Adam used||עֲצֵי גֹפֶר
11|2|p Gen.6.14|Where did Noach put pitch on the [ark]?|On the inside and the outside|Only on the outside|Only on the roof|Only around the door|Pitch is a sticky tar that keeps water out. The Torah calls it kofer.|מִבַּיִת וּמִחוּץ
12|1|r Gen.6.14|For how many years was Noach busy with the [ark]?|120 years|40 years|7 years|600 years||
13|2|r Gen.6.14|Hashem could have saved Noach in many ways. Why such a long building job?|So that people would ask about it, and perhaps [repent]|So that Noach and his three sons would become strong enough|So that the wood would have time to dry|So that the animals would have enough time to grow and to come from far away||
14|1|p Gen.6.15|What was the size of the [ark], in amos: length, width, height?|300, 50, 30|100, 100, 100|120, 40, 7|30, 300, 50||
15|2|r Gen.6.16|What are Rashi’s two explanations of this part of the [ark]?|A window, or a precious stone that gave light|A wide door, or a tall ladder that reached the roof|A lamp of oil, or a fireplace|A roof, or a sail||צֹהַר
16|2|r Gen.6.16|How wide was the [ark] at its very top?|One amah|Fifty amos|Ten amos|Thirty amos|The roof sloped, so that the water would run off.|
17|1|p Gen.6.16|Where was the door of the [ark]?|In its side|In its roof|In its floor|It had no door||
18|1|r Gen.6.16|The [ark] had three levels. Match each level to what was there.|Top = People / Middle = Animals / Bottom = Waste||||
19|1|p Gen.7.7|How many people were saved in the [ark]?|Eight|Four|Two|Twelve|Noach and his wife, their three sons, and the sons’ three wives.|
20|1|p Gen.7.2|How many of each [pure] animal did Noach bring?|Seven pairs|One pair|Three pairs|Forty pairs|Of each animal that is not [pure] he brought one pair.|
21|2|r Gen.7.2|Why did Noach bring extra [pure] animals?|To bring [offerings] from them after the [flood]|To give milk to the other animals|To pull the heavy [ark] out of the water and up the mountain|To sell them after the [flood]||
22|2|r Gen.6.20|How did Noach gather all the different kinds of animals?|They came to him by themselves|He trapped them in nets|His sons went to every land to look for them|He bought them in the market||
23|2|t Gen.7.8 and Pesachim 3a|The Torah says “the animal that is not [pure],” and not simply “impure.” What does this teach?|To use refined words, even if it takes more of them|To say everything twice|To count the animals with care|To speak in as few words as we can, whenever we can||אֲשֶׁר אֵינֶנָּה טְהֹרָה
24|2|r Gen.7.4|The [flood] was held back for seven days. In whose honor?|Metushelach, who had just died|Adam, whose birthday came that week|Lemech, who was sick|Chanoch, who was on a journey|The seven days were the mourning for him.|
25|3|r Gen.7.7|“Because of the waters of the [flood].” What does Rashi learn about when Noach went in?|He went in only when the water forced him|He went in a year early|He went in long before all of his neighbors|He went in on Shabbat|Rashi says that Noach’s own faith was not complete.|מִפְּנֵי מֵי הַמַּבּוּל
26|2|r Gen.7.16|People wanted to break the [ark]. How did Hashem protect it?|He put bears and lions around it|He hid it in a cloud|He put a high wall of fire all around it|He made the people fall asleep||
27|1|p Gen.7.6|How old was Noach when the [flood] began?|600|120|950|40||
28|3|r Gen.7.11|The [flood] began on the 17th of the “second month.” Which two months are suggested?|Cheshvan or Iyar|Tishrei or Nisan|Kislev or Sivan|Elul or Adar|Rabbi Eliezer says Cheshvan, and Rabbi Yehoshua says Iyar.|בַּחֹדֶשׁ הַשֵּׁנִי
29|2|p Gen.7.11|From which two directions did the water come?|From below and from above|From the east and from the west|From the sea and from the river|From the north and from the south|The springs of the deep burst open, and so did the windows of the heavens.|
30|3|r Gen.7.12|Why does the Torah first call it “rain” and not “[flood]”?|It began gently, and could still have become a blessing|It rained only on the sea at first, and not on the dry land|Nobody had seen a [flood] before|It stopped after one hour|If the people had changed their ways, it would have been rain of blessing.|גֶּשֶׁם
31|1|p Gen.7.12|For how long did the rain fall?|40 days and 40 nights|7 days and 7 nights|3 days and 3 nights|120 days and 120 nights||
32|2|p Gen.7.20|How high above the mountains did the water rise?|15 amos|3 amos|50 amos|300 amos||
33|2|r Gen.7.22|Which creatures outside the [ark] stayed alive?|The fish|The birds|The insects|The elephants|The pasuk says that everything “on dry land” died.|בֶּחָרָבָה
34|2|r Gen.7.23|According to one Midrash, how was Noach hurt in the [ark]?|He was late with the lion’s food, and it struck him|He fell from the top level of the [ark] to the bottom|The elephant stepped on his foot|A snake bit him in the dark||
35|2|p Gen.7.24|For how many days did the waters stay strong on the earth?|150 days|40 days|7 days|365 days||
36|3|r Gen.8.22|“Day and night shall not cease.” What does Rashi learn about the year of the [flood]?|Day and night could not be told apart|The days were twice as long as they are now|The sun was hotter than ever|Nobody slept at night|The sun, moon and stars did not do their work that year.|וְיוֹם וָלַיְלָה לֹא יִשְׁבֹּתוּ
37|1|p Gen.8.1|What did Hashem send over the earth to calm the water?|A wind|A fire|A bird|A cloud||
38|1|p Gen.8.4|Where did the [ark] come to rest?|On the mountains of Ararat|On Har Sinai|On the Mount of Olives, near Yerushalayim|In the valley of Shinar||
39|1|p Gen.8.7|Which bird did Noach send out first?|The [raven]|The [dove]|The eagle|The stork|It kept going back and forth until the water dried.|
40|1|p Gen.8.11|What did the [dove] bring back the second time?|An olive leaf|A grape|A fig|A flower|The first time it found no place to rest. The third time it did not come back.|
41|2|p Gen.8.10|How long did Noach wait before he sent the [dove] again?|Seven days|One day|Forty days|Three months||
42|2|r Gen.8.11|What do we learn from the [dove]’s choice of a bitter olive leaf?|Better bitter food from Hashem than sweet food from people|Bitter food is healthier than sweet food|Birds cannot taste anything|The olive tree is the first tree to grow after a [flood]||
43|3|r Gen.8.14|The earth was dry on the 27th of the second month, a year after the [flood] began on the 17th. Why the extra days?|To make a full solar year, 11 days longer than 12 lunar months|To give Noach and his family enough time to clean the [ark] and to pack|Because the [ark] was stuck on the mountain|Because Shabbat came in the middle|Rashi counts the 17th and the 27th too, and that makes 11 days.|
44|1|p Gen.8.16|The ground was dry. What was Noach still waiting for?|For Hashem to tell him to go out|For the [raven] to come back|For his sons to open the door and look out|For the sun to set||
45|1|p Gen.8.20|What did Noach build first after he left the [ark]?|An [altar]|A house|A tower|A bridge|He brought [offerings] on it.|
46|2|p Gen.8.21|Which words tell how Hashem accepted Noach’s [offerings]?|“A pleasing aroma”|“A strong hand”|“A great light”|“A still, small voice”||רֵיחַ הַנִּיחֹחַ
47|1|p Gen.9.1|With which [blessing] did Hashem send Noach and his sons to rebuild the world?|“Be fruitful and multiply, and fill the earth”|“Build a city and a tower”|“Be strong and brave, and do not be afraid of them”|“Rest on the seventh day”||פְּרוּ וּרְבוּ
48|2|r Gen.9.3|Adam was not allowed to eat it, but after the [flood] people were. What is it?|Meat|Bread|Fruit|Honey||
49|2|r Gen.9.4|People were now allowed to eat meat. Which limit was put on it?|Not to eat a part of an animal that is still alive|To eat it only at night|To eat it only on holidays, and only with the family|To eat it only with bread|This is called eiver min hachai.|
50|2|p Gen.9.6|What reason does the Torah give for treating murder so seriously?|People were made in the image of Hashem|The earth belongs to everyone who lives on it|Noach asked for this rule|There were only eight people left||בְּצֶלֶם אֱלֹהִים
51|2|t Sanhedrin 56a|Which of these is not one of the seven mitzvot of Bnei Noach?|To keep Shabbat|To set up courts|Not to steal|Not to eat a part of a living animal|The seven: courts, no cursing Hashem, no [idols], no forbidden relations, no murder, no stealing, and no part of a living animal.|
52|1|p Gen.9.13|What is the sign that Hashem will never again bring a [flood] on the whole world?|The rainbow|The moon|The olive leaf|The north star||קַשְׁתִּי
53|3|r Gen.9.12|This word is written without its vavs. What does Rashi learn?|Some generations were so righteous that they did not need the sign|The rainbow has missing colors|The promise was for a short time only, until the days of Avraham|Noach wrote it in a hurry|Such as the generations of Chizkiyahu and of Rabbi Shimon bar Yochai.|לְדֹרֹת
54|2|t Berachos 59a and Shulchan Aruch, Orach Chaim 229:1|How does the [blessing] on a rainbow end?|Who remembers the covenant|Whose strength fills the world|Who creates the fruit of the tree|Who brings bread out of the earth|Zocher {habrit|habris||haberith}, {v’ne’eman bivrito|v’ne’eman bivriso||wene’eman bivritho}, v’kayam b’ma’amaro.|זוֹכֵר הַבְּרִית
55|3|t Chagigah 16a and Shulchan Aruch, Orach Chaim 229:1|What caution does halachah give about a rainbow?|Not to stare at it|Not to point at the clouds|Not to speak while it can be seen|Not to go outdoors||
56|1|p Gen.9.20|What did Noach plant after the [flood]?|A vineyard|A field of wheat|An olive tree|A garden of roses||וַיִּטַּע כָּרֶם
57|3|r Gen.9.20|What criticism does Rashi find in this word?|He lowered himself: he should have planted something else first|He waited too long, and the best time for planting was over|He planted in the wrong land|He worked without his sons||וַיָּחֶל
58|2|p Gen.9.23|How did Shem and Yefet protect their father’s honor?|They walked in backward and covered him without looking|They woke him, and told him what Cham had done|They closed the door and left|They called their wives to help|Cham had looked, and told his brothers outside.|
59|3|r Gen.9.23|Two brothers acted, but this word is singular. What does Rashi learn?|Shem put in more effort|Only Yefet was at home that day|The cloak was very small|They took turns|As a reward, Shem’s descendants were given the mitzvah of tzitzit.|וַיִּקַּח שֵׁם וָיֶפֶת
60|2|p Gen.9.25|Whom did Noach curse?|Kenaan, the son of Cham|Yefet, his own son|Nimrod, the mighty king of Bavel|Lot, the son of Haran|The curse was that he would be a slave to his brothers.|
61|2|p Gen.9.27|What did Noach ask for Yefet?|That Hashem would give him wide borders|That he would live 950 years|That he would build a tower up to the sky|That he would become a shepherd|Rashi: “in the tents of Shem” means that the Shechinah will rest in Yisrael.|יַפְתְּ אֱלֹהִים לְיֶפֶת
62|2|r Gen.10.8|What does Rashi say about Nimrod?|He led the world to rebel against Hashem|He helped Noach and his sons build the [ark]|He was the first farmer|He ran away from Bavel|His name is like himrid, “he made them rebel.”|נִמְרֹד
63|3|t Gen.10|How many nations came from Noach’s sons?|70|12|40|613|14 from Yefet, 30 from Cham and 26 from Shem.|
64|1|r Gen.11.1|Which language did everyone speak before the tower?|Lashon hakodesh|Aramaic|Egyptian|Greek||שָׂפָה אֶחָת
65|2|p Gen.11.2|Where did the people settle before they built the tower?|In a valley in the land of Shinar|High on the mountains of Ararat|By the sea in Kenaan|In the land of Egypt|They had come from the east.|בְּאֶרֶץ שִׁנְעָר
66|2|r Gen.11.3|Why did the builders use bricks?|There were no stones in the valley|Bricks are lighter to carry than wood|Nimrod sold bricks|Stones were too expensive||הָבָה נִלְבְּנָה לְבֵנִים
67|2|p Gen.11.4|What did the builders say they wanted?|To make a name for themselves, and not be scattered|To find the [ark], and to live in it if the water came back|To be safe from wild animals|To store food for a hungry year||וְנַעֲשֶׂה לָּנוּ שֵׁם
68|1|p Gen.11.7|How did Hashem stop the building of the tower?|He mixed up their language|He sent another [flood]|He sent a great fire|He made it dark for forty days|He also scattered them over the whole earth.|
69|2|r Gen.11.7|What is Rashi’s example of the mixed-up languages?|One asked for a brick, and the other brought mortar|One asked for water, and the other brought wine|One said “stop,” and the other kept on building higher|One sang, and the other laughed|Then the first one attacked the other.|
70|2|p Gen.11.9|Why is the city called Bavel?|Hashem mixed up the languages there|A king named Bavel built it for his son|It was built from bricks|It was built next to a river||בָּלַל
71|3|r Gen.11.9|The people of the tower were not destroyed, but the generation of the [flood] was. Why?|The people of the tower lived together in peace|The people of the tower were fewer|The people of the tower said that they were sorry|The people of the tower hid in the valley|Rashi: this shows how great peace is, and how hateful fighting is.|
72|2|t Avos 5:2|There were ten generations from Noach to Avraham. What does this teach?|How patient Hashem is|How long people lived|How large the world is|How quickly people forget|They kept angering Him until Avraham came and received the reward of them all.|
73|1|p Gen.11.26|Who were the three sons of Terach?|Avram, Nachor and Haran|Shem, Cham and Yefet|Kush, Nimrod and Lot|Kayin, Hevel and Shet||
74|1|r Gen.11.28|Nimrod had Avram thrown into a fire. What happened?|He was saved by a miracle|He put it out with water|His brother pulled him out in time|Rain came down||
75|2|r Gen.11.28|Why was Haran not saved from the fire, although Avram was?|He waited to see who would win before he chose a side|He was older than Avram|He jumped in by himself|He had helped Nimrod to build the tower up to the sky||
76|1|p Gen.11.27|How was Lot related to Avram?|He was his nephew|He was his brother|He was his son|He was his uncle|Lot was the son of Avram’s brother Haran.|
77|3!|r Gen.11.29|By what other name does the Torah call Sarai?|Yiskah|Milkah|Na’amah|Adah|Rashi: she saw with ruach hakodesh, all looked at her beauty, and the name also hints to nobility.|
78|3|r Gen.11.29|Sarai is Yiskah. How was she related to Avram before they married?|She was the daughter of his brother Haran|She was the daughter of his brother Nachor|She was the sister of Nimrod|She was not related to him||
79|2|p Gen.11.31|Terach’s family left Ur Kasdim. Where did they stop?|In Charan|In Kenaan|In Bavel|In Egypt|They were on the way to Kenaan.|
80|3|r Gen.11.32|The Torah tells of Terach’s death before Avram leaves, although he died later. Why?|So that people would not say that Avram failed to honor his father|So that the parasha would end with the large number of his years|Because nobody in Charan could say in which year he really died|Because Avram had forgotten him||
81|3|t Gen.9.28 and Gen.11|Use the years in the parasha: how old was Avram when Noach died?|58|10|75|120|Avram was born in the year 1948 from Creation, and Noach died in 2006.|
` };
// How a word is written: in plain English for the Standard and Conservative styles, and in Hebrew for the others.
const parshaTerms = {
  ark: "teivah", flood: "mabul", offerings: "{korbanot|korbanos||qorbonoth}", altar: "{mizbe’ach|mizbei’ach||}", pure: "tahor", dove: "yonah", raven: "orev",
  blessing: "{berachah|brachah||berokhoh}", repent: "do {teshuvah|||teshuvoh}", idols: "avodah zarah"
};
const parshaPlain = { idols: "idol worship", repent: "change their ways", raven: "raven", dove: "dove" };

/* ---------- The lesson ---------- */
const PARSHA_QUESTIONS = 10; // in one lesson
const inPlain = () => ["standard", "conservative"].includes(communityStyle().id);
// The text the way the community writes it.
function parshaText(text) {
  return inWording(text.replace(/(?:\b(an? ))?\[(\w+)\]/gi, (_, article, word) => {
    const now = inPlain() ? parshaPlain[word] || word : parshaTerms[word];
    return (article ? `${article[0]}${/^\{?[aeiou]/.test(now) ? "n" : ""} ` : "") + now;
  }).replace(/Shet\b/g, "{Shet|Sheis||Sheth}").replace(/mitzvot\b/g, "{mitzvot|mitzvos||misvoth}").replace(/tzitzit\b/g, "{tzitzit|tzitzis||sisith}").replace(/Berachos\b/g, "{Berachot|Berachos||Berakhoth}").replace(/Lashon hakodesh/g, "{Lashon hakodesh|Loshon hakodesh||Lashon haqodesh}"));
}
const parshaLists = new Map();
// The questions of a parasha that fit the age, each as { n, age, ask, right, wrong, more, hebrew, from }.
function parshaList(part) {
  if (!parshaLists.has(part)) parshaLists.set(part, parshaQuestions[part].trim().split("\n").map((line) => {
    const [n, age, source, ask, right, ...rest] = line.replace(/\{[^}]*\}/g, (all) => all.replaceAll("|", "\u0001")).split("|").map((item) => item.replaceAll("\u0001", "|"));
    const wrong = rest.slice(0, 3);
    return { n: Number(n), age: Number(age[0]), hide: age.includes("!"), source, ask, right, wrong, more: rest[3] || "", hebrew: rest[4] || "" };
  }));
  const level = ageGroups.indexOf(ageRule()) + 1;
  return parshaLists.get(part).filter((item) => item.age <= level && !(item.hide && tzniusOn()));
}
// Where the answer is found: “Rashi, Bereishis ו:יד”.
function parshaSource(source) {
  const kind = source[0], place = source.slice(2);
  if (kind !== "t") return `${kind === "r" ? "Rashi, " : ""}${tanachRef(place)}`;
  return parshaText(place.replace(/Gen\.(\d+)\.(\d+)/g, (ref) => `<${ref}>`).replace(/Gen\.(\d+)/g, (whole, perek, at, all) => (all[at - 1] === "<" ? whole : `${shortName("Gen")} ${perekName(perek)}`))).replace(/<(Gen\.\d+\.\d+)>/g, (_, ref) => tanachRef(ref));
}
function parshaQuestion({ source, ask, right: answerText, wrong, more, hebrew }) {
  const note = (text) => `${text} <span class="dikduk-source">${parshaSource(source)}</span>`;
  const cue = { p: "In the pasuk", r: "In Rashi", t: "From our sages" }[source[0]];
  if (answerText.includes(" = ")) {
    const items = answerText.split(" / ").map((pair) => pair.split(" = ").map(parshaText)).map(([word, answer]) => ({ word: `<span lang="en" dir="ltr">${word}</span>`, answer }));
    const order = items.map((_, i) => i);
    let right = order;
    while (right.every((item, i) => item === i)) right = shuffled(order); // never with the answers side by side
    return { kind: "match", lines: true, cue: "Matching", prompt: parshaText(ask), term: "", options: [], items, left: order, right, note: note(items.map(({ word, answer }) => `${word}: ${answer}`).join(" · ")) };
  }
  const options = [answerText, ...(ageGroups.indexOf(ageRule()) ? wrong : shuffled(wrong).slice(0, 2))].map(parshaText);
  const answer = options[0];
  return { correct: 0, cue: inWording(cue), prompt: parshaText(ask), term: hebrew, options, note: note(more ? `${answer}${/[.!?”]$/.test(answer) ? "" : "."} ${parshaText(more)}` : answer) };
}
// Ten questions that did not come up yet, in the order of the story.
function makeParshaQuestions(index, part) {
  const all = parshaList(part);
  let seen = (state.parshaSeen[index] || []).filter((n) => all.some((item) => item.n === n));
  let fresh = all.filter(({ n }) => !seen.includes(n));
  if (!fresh.length) { seen = []; fresh = all; }
  const picked = shuffled(fresh).slice(0, PARSHA_QUESTIONS);
  if (picked.length < Math.min(PARSHA_QUESTIONS, all.length)) picked.push(...shuffled(all.filter((item) => !picked.includes(item))).slice(0, PARSHA_QUESTIONS - picked.length));
  state.parshaSeen = { ...state.parshaSeen, [index]: [...new Set([...seen, ...picked.map(({ n }) => n)])] };
  return picked.sort((a, b) => a.n - b.n).map(parshaQuestion);
}
