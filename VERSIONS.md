# Leshoni version log

Every chat or person who changes Leshoni reads this first and adds a row for each new version. The newest version is the top row.

## Which version is which

| Question | Where to look |
|---|---|
| What is committed on main? | The top row of the table below, on the `main` branch. `git fetch origin main`, then `git show origin/main:VERSIONS.md` |
| What is running on a computer? | The number at the bottom of the app's Settings page. It comes from `APP_VERSION` in `app.js`. |
| Is the computer behind? | If Settings shows a lower number than the top row on main, run `git checkout main`, then `git pull origin main`, and press Ctrl + F5 in the browser. |
| Is something waiting on a branch? | `git branch -r --no-merged origin/main` after `git fetch origin` |

## Making a new version

Several chats work on Leshoni, sometimes at the same time.

1. **Before starting:** `git fetch origin`, and start from the newest `origin/main`.
2. **Before committing:** fetch again. If main moved, bring it in and keep both sets of changes.
3. **Take the next number** after the top row on main. If another chat used your number first, take the one after it. Never use a number twice.
4. **Raise the number everywhere:** `APP_VERSION` and `APP_UPDATED` in `app.js`, and every `?v=` in `index.html`.
5. **Add a row** at the top of the table, with "this commit" in the Commit column. Replace the "this commit" of the row below it with that version's commit id (`git log --oneline origin/main`).
6. **Test,** then push. Never force-push main.
7. **Push to main only when the owner has said yes.** Until then push a branch, so the table on main lists only what is really on main.

## Versions on main

Times are New York time.

| Version | Date | Commit | What changed |
|---|---|---|---|
| **1.39** | Jan 1, 2027 | this commit | Chumash: “Questions on Noach,” next to the words of Noach. 81 questions on the story from `questions/noach_questions.csv`, without the 4 open-ended ones, with wrong answers, the place in the pesukim or Rashi, and harder ones for older students (`parsha-questions.js`). Other parshiyos can be added there. A lesson now opens at the top of the page. |
| 1.38 | Jan 1, 2027, 03:13 | `fc6f7bd` | Dictionary: 26 words of the Zohar (`zohar-words.js`), from the owner’s page of the Idra Rabba. “Zohar” in the list of kinds shows them all. They do not come up in lessons. |
| 1.37 | Jan 1, 2027, 02:14 | `38ac27d` | Modern Hebrew: a Conversations page, opened from the map, with 1,008 conversations of six or eight lines. 798 are new (`modern-talk-bank.js`: 121 scripts, each with several sets of words) and 210 are the ones of the lessons. 18 subjects, three degrees of difficulty and “Surprise me.” A conversation does not come back until the others of its subject are done. |
| 1.36 | Jan 1, 2027, 02:09 | `9f9b5be` | Rashi & Gemara phrases, daf by daf: the page with all the lines to read is gone. Every line is now a question of its own: read it, tap a word to see what it means, and choose what the line says. Five mixed questions follow. The dapim to pick from run from right to left. On a phone these lessons fill the screen, as on the Modern side. |
| 1.35 | Jan 1, 2027, 01:54 | `d926660` | Partly right answers, on both sides: one word of a sentence out of place counts, and an answer that is at least half right costs nothing and comes back later. The tiles and pairs that are right are green. In Modern Hebrew a word such as גם can stand in another place. In conversations, what the other person says fits what the learner said, and choosing an answer is never wrong. |
| 1.34 | Jan 1, 2027, 01:46 | `6504930` | Modern conversations: all 210 have six lines, and the whole conversation stays on the screen. The learner can answer freely (`modern-talks.js`): no answer is wrong, the other person answers even a surprising one, and the conversation comes back. “Without nekudos” is now sentences and paragraphs in Hebrew with some of the words in English: the learner picks the Hebrew word from a list. The website opens a new version by itself, on the main page. |
| 1.33 | Jan 1, 2027, 01:18 | `53b579a` | Modern Hebrew on a phone (`modern-phone.css`): a lesson fills the screen, with the button always at the bottom; typing has a phone keyboard; the map, lesson page, plans and dictionary are tighter. Conversations: every reply is now a question, to put in order or to choose, in place of reading the whole conversation. Hebrew options show a question mark on the right side. |
| 1.32 | Jan 1, 2027, 00:52 | `9fd3a17` | Reading grid and Nikud grid: new drawings of the five parts of the mouth, from the owner's picture (`mouth/`). |
| 1.31 | Dec 31, 2026, 20:35 | `2a71665` | Pick a Gemara (`shas.js`, `gemara/`): any of the 37 masechtos of the Bavli and a perek of it. Keriah reads the words of the perek, Gemara words teaches them, and the phrases unit goes daf by daf: read the lines, then answer questions, 45,000 lines in all. The meanings were matched by computer and a teacher should check them. Typed answers: another word that means the same is right too, such as yard for courtyard (`synonyms.js`). Modern voice: it gets the everyday spelling without nekudos, because some voices read תּוֹדָה and דָּנִי wrong. |
| 1.30 | Dec 31, 2026, 19:52 | `d4877be` | Ketuvim: 8,000 words in 41 parts (`ketuvim-bank.js`), without Shir HaShirim. Common words, famous names and numbers are out of Chumash, Navi and Ketuvim, with harder words in their place: Chumash 5,780, Navi 8,000. Onkelos still has its common words. The unit is called Tanach & Rashi. Three mixed-up names fixed (Noa, Haran, Avel). |
| 1.29 | Dec 31, 2026, 17:58 | `d87c365` | Aleph-Beis: many more question types in the five levels (letter hunt, odd one out, what comes next, put in order, matching, swap, true or false), 8, 12 or 16 questions by age, and eight extra challenges after level 5, ending with a race against your own best time (`letter-games.js`). The challenges are not needed for the next unit. |
| 1.28 | Dec 31, 2026, 17:26 | `4f57c27` | Onkelos: 8,000 words by parasha (`onkelos-bank.js`), with every question type of Chumash and a new one, “Onkelos and the Torah,” that asks for the Torah word or the Onkelos word. Nikud lesson: questions by age, 8 under 8, 12 for 8 to 12 and 16 for 13 or older, made fresh every time (`nikud.js`). Reading grid: “Mix nekudos” mixes any vowels that are picked, or all 8, and Shuffle deals a new mix. The blue box that phones paint over a tapped button is gone. |
| 1.27 | Dec 31, 2026 | `3c2d3ca` | A much bigger gold halo around the forest buttons when the pointer is over them, and a wider one after a press. A new lesson page on the Modern side: the city of the lesson from the owner’s map on top, a parchment card with a picture, a color and some words for every part, and the steps as green and gold stops on a trail. |
| 1.26 | Dec 31, 2026, 16:30 | `5cb1daa` | Modern Hebrew lessons do not repeat themselves. Every part has 12 sentences and 3 conversations instead of 3 and 1 (`modern-more.js`), a sentence is asked about once in a lesson, and the next time the ones not used yet come first. Words are shown inside sentences. Two conversations in every Talk lesson, and a few sentences from the part before. Grammar notes say he and she instead of boy and girl. The map is the owner’s picture, `israel-map.png` (use it as it is, do not redraw it), with the lessons at their real cities. |
| 1.25 | Dec 31, 2026, 13:18 | `5f10212` | Typing course: 350 levels instead of 62, in stages from the first keys to college words, with 45 stories, the English under the words, a test to skip the keys, and goals that rise. Dictionary: 16578 words (it was 10,195), with college words, literary words marked “in Tanach,” and every lesson word; the search understands English forms (sunk, went, children) and small spelling slips. Lesson 14, College: 5 parts, under the map. Tznius rules also leave out intimacy, private parts of the body and underclothes, and unsuitable words that 1.24 still had are gone for everyone. Forest button on every main and round button: plain CSS in `forest-button.css`, from the owner’s design. |
| 1.24 | Dec 31, 2026, 12:23 | `67c7af5` | Modern Hebrew: a second program, switched on in Settings (Type of Hebrew). Lessons 1 to 13 (written for kindergarten to grade 12; students only see the lesson number), 65 lesson plans, a map of 13 cities, words / sentences / talk steps, a final check, verbs in past, present and future, reading without nekudos (from Lesson 4), a dictionary of 10,195 words that the lessons rotate through, and a typing course of 62 levels. Tznius rules in the teacher settings, for both programs. Ayil’s head is the owner’s GIFs (`ayil-head.gif`, and `ayil-excited.gif` for right answers), used as they are; do not redraw them. |
| 1.23 | Dec 31, 2026, 11:40 | `da6fc7e` | Round buttons are plain CSS now: a flat circle that goes down and comes up in a quarter of a second. The owner asked for this in place of the 40 pictures, the rays and the sparkles, which are gone. |
| 1.22 | Dec 31, 2026, 11:33 | `8cb8c6e` | Button press: still the owner’s 40 pictures, with the painted “GO!” taken out, so each button keeps its own word, number or letter and its own colour (`press-green.webp`, `press-white.webp`, `press-blue.webp`). Report box: a Submit button that closes it, and room for 3,000 letters instead of 500. |
| 1.21 | Dec 31, 2026, 11:00 | `9636674` | Round buttons: the press now plays the 40 pictures of the owner’s sheet itself (`press-button.webp`, `press-glow.webp`), in 0.67 seconds. Do not redraw them in code. |
| 1.20 | Dec 31, 2026, 10:55 | `bbb971d` | Round buttons: the press follows the owner’s 40-frame sheet (down, hold, up, sparks, burst, peak glow, pulse, fade) and takes 0.6 seconds instead of 0.9. The motion lines are gone. In `glow.css` and `pressRound` in `app.js`. |
| 1.19 | Dec 31, 2026, 10:45 | `c411f67` | Question log: mark a question as wrong, write what to change, and copy or download the list. Questions answered wrong are listed too. The teacher can turn the report button off. This version log. |
| 1.18 | Dec 31, 2026, 10:33 | `a249fd9` | Eight-frame button press, "Go" instead of a check mark on the front page, sources in Hebrew letters |
| 1.17 | Dec 31, 2026, 10:26 | `fefa47e` | Chumash, Navi & Rashi: pick a parasha, a sefer or Rashi. 8,000 Chumash words, 8,000 Navi words, 119 Rashi terms. Also has the Dikduk underlines, Dikduk question types and on/off switches from the other 1.16. |
| 1.16 | Dec 31, 2026, 10:20 | `5589621` | Gold glow on buttons, two parts of the mouth at once in the Nikud grid. (Two chats used 1.16. The other one, `abc0efe`, reached main as part of 1.17.) |
| 1.15 | Dec 31, 2026, 09:56 | `630b9fd` | New button click and coin sounds, a jingle for the first right answer |
| 1.14 | Dec 31, 2026, 09:38 | `1d7f2d5` | Modern / Lashon switch moved to Settings; Gemara unit rebuilt with ten question types from the 2,000-word bank |
| 1.13 | Dec 31, 2026, 07:33 | `9d74bf0` | Dikduk unit with 750 words, a level for debated shvas, and a style for each community set by the teacher |
| 1.12 | Dec 30, 2026, 23:57 | `4331cf2` | Definitions on every Keriah word, bigger type, 2,000-word Gemara bank |
| 1.11 | Dec 30, 2026, 23:47 | `f48c523` | Shuffle deals a new set of Keriah words |
| 1.10 | Dec 30, 2026, 23:35 | `bd14a66` | Keriah words by grade on ten levels; click sound only on trail buttons. (There is no 1.9 on main.) |
| 1.8 | Dec 30, 2026, 23:08 | `c0e822d` | The path drawn as green rocks |
| 1.7 | Dec 30, 2026, 23:03 | `2e54a4f` | The path broken into random pieces |
| 1.6 | Dec 30, 2026, 22:52 | `185ac76` | Nikud grid, Shuffle button, metallic coin sounds |
| 1.5 | Dec 30, 2026, 22:32 | `e568d47` | Laughing film for the big Ayil, reading grid on the main path, green instead of teal |
| 1.4 | Dec 30, 2026, 22:11 | `aaa322b` | Windier path, white unfinished buttons, "Almost there," silly Ayils along the way |
| 1.3 | Dec 30, 2026, 21:56 | `9c1beba` | Reading grid with a teacher for under 8, winding paths, Ayil's laugh |
| 1.2 | Dec 30, 2026, 20:17 | `5a2b6d7` | Button sound, and a temporary switch that unlocks everything |
| 1.1 | Dec 30, 2026, 20:04 | `1408dd9` | Real coin sounds, smoother animation, and the first version number |
| (none) | Dec 28 to 30, 2026 | `6383df9` to `7d4038c` | First app, scoring and streaks, Ayil, coins, age groups, Hebrew wording switch, Jewish History map |

## Fixing questions from the question log

The app's question log (Settings, Question log) gives a list of questions with "WHAT TO CHANGE." The app cannot edit its own files, so the changes are made here:

| Unit | File |
|---|---|
| Aleph-Beis | `letters.js` (the letters), `letter-games.js` (questions and challenges) |
| Nikud | `nikud.js` (questions), `grid.js` (the vowels and their sounds, and both grids) |
| Keriah | `keriah-words.js`, `keriah.js` |
| Dikduk | `dikduk-words.js` (words), `dikduk.js` (questions) |
| Chumash, Navi, Ketuvim | `chumash-bank.js`, `navi-bank.js`, `ketuvim-bank.js` (words and meanings), `tanach.js` (questions); questions on the story of a parasha: `parsha-questions.js`, from the `questions` folder |
| Rashi | `rashi-bank.js` |
| Onkelos | `onkelos-bank.js` (words and meanings), `tanach.js` (questions) |
| Gemara | `gemara-bank.js` (words), `gemara-games.js` (questions) |
| Pick a Gemara (Keriah, Gemara words, phrases) | `shas.js` (pages and questions), `gemara/` (one file for each masechta) |
| Typed answers that mean the same | `synonyms.js` |
| Jewish History | `history.js` |
| Modern Hebrew lesson plans (words, sentences, conversations) | `modern-plans-1.js` (K to 5), `modern-plans-2.js` (6 to 12), `modern-plans-3.js` (college), `modern-more.js` (more sentences and conversations) |
| Modern Hebrew dictionary and verb forms | `dictionary.js`; words of the Zohar: `zohar-words.js` |
| Modern Hebrew questions, map and pages | `modern.js` |
| Modern Hebrew conversations | `modern-talks.js` (free answers, drawing), `modern-plans-1.js` to `-3.js` and `modern-more.js` (the lines of the lessons), `modern-talk-bank.js` (the Conversations page; add new ones at the end) |
| Modern Hebrew on a phone | `modern-phone.css` |
| Reading without nekudos | `modern-reading.js` |
| Typing course | `typing.js` (levels), `typing-stories.js` (stories and college words) |
| Tznius rules | `community.js` |
| Other short lessons | `app.js` |
| Names and terms by community | `community.js` |
