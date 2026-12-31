// The Jewish History page: a jigsaw map where every finished unit locks its piece into place.
// Lessons use the same engine as the Hebrew units, so coins, ages and sounds work the same way.
const historyEras = ["Torah Era", "Prophets", "Kings", "Second Temple", "Diaspora", "Modern Era"];
const historyText = [
  {
    id: "history-noah", title: "Noah & the Ark", subtitle: "Sail through the flood & meet the rainbow", icon: "🌈", outfit: "explorer",
    invite: "to board the ark with Noah",
    lesson: [
      { prompt: "How long did the rain of the flood fall?", term: "מַבּוּל", options: ["Forty days and forty nights", "Seven days and seven nights", "One hundred days"], correct: 0, note: "The rain fell for forty days and forty nights. מַבּוּל means “flood.”" },
      { prompt: "Which bird came back with an olive leaf?", term: "עֲלֵה זַיִת", options: ["The dove", "The raven", "The eagle"], correct: 0, note: "The dove, יוֹנָה, brought an olive leaf in its beak. That is how Noah knew the water had gone down." },
      { prompt: "Where did the ark come to rest?", term: "תֵּבָה", options: ["The mountains of Ararat", "Mount Sinai", "Mount Carmel"], correct: 0, note: "The ark, תֵּבָה, came to rest on the mountains of Ararat." },
      { prompt: "What did Hashem place in the sky as the sign of His promise?", term: "בְּרִית", options: ["A rainbow", "A star", "A pillar of cloud"], correct: 0, note: "The rainbow, קֶשֶׁת, is the sign of the בְּרִית: a flood will never again destroy the earth." },
      { prompt: "Who went into the ark together with Noah?", term: "נֹחַ", options: ["His wife, his sons and their wives", "All of his neighbors", "Only the animals"], correct: 0, note: "Noah went in with his wife, his three sons, Shem, Cham and Yefet, and their wives." }
    ]
  },
  {
    id: "history-avraham", title: "Avraham’s Journey", subtitle: "Discover our first Patriarch & the journey to Canaan", icon: "⛺", outfit: "avraham",
    invite: "to follow Avraham’s journey to Canaan",
    lesson: [
      { prompt: "What did Hashem tell Avraham to do with the words לֶךְ לְךָ?", term: "לֶךְ לְךָ", options: ["Leave home for a land He would show him", "Build an ark", "Go back to his father’s house"], correct: 0, note: "לֶךְ לְךָ means “go for yourself.” Avraham left his land and his father’s house and trusted Hashem to show him the way." },
      { prompt: "Which land did Avraham travel to?", term: "אֶרֶץ", options: ["Canaan", "Ararat", "Babylon"], correct: 0, note: "Avraham came to the land of Canaan, אֶרֶץ כְּנַעַן, and Hashem promised it to his children." },
      { prompt: "Who was Avraham’s wife?", term: "אַבְרָהָם", options: ["Sarah", "Rivkah", "Rachel"], correct: 0, note: "Sarah, שָׂרָה, traveled with Avraham. She is the first of our four Matriarchs." },
      { prompt: "Why is Avraham’s tent shown open on all four sides?", term: "אֹהֶל", options: ["So guests could come in from every direction", "So the camels could sleep inside", "Because the wind blew it open"], correct: 0, note: "Our tradition teaches that Avraham’s tent, אֹהֶל, was open on every side to welcome travelers. This is הַכְנָסַת אוֹרְחִים, welcoming guests." },
      { prompt: "Hashem told Avraham his children would be as many as the…", term: "כּוֹכָבִים", options: ["Stars in the sky", "Trees in the forest", "Fish in the sea"], correct: 0, note: "Hashem told Avraham to look up and count the stars, כּוֹכָבִים, if he could." }
    ]
  },
  {
    id: "history-joseph", title: "Egypt & Joseph", subtitle: "From the pit to Pharaoh’s palace", icon: "🌾", outfit: "egypt",
    invite: "to travel down to Egypt with Joseph",
    lesson: [
      { prompt: "What special gift did Yaakov give Joseph?", term: "יוֹסֵף", options: ["A special coat", "A gold ring", "A shepherd’s staff"], correct: 0, note: "Yaakov gave Joseph a special coat, כְּתֹנֶת פַּסִּים." },
      { prompt: "What did the seven thin cows in Pharaoh’s dream mean?", term: "חֲלוֹם", options: ["Seven years of famine", "Seven years of plenty", "Seven brothers"], correct: 0, note: "Joseph explained the dream, חֲלוֹם: seven years of plenty, and then seven years of famine." },
      { prompt: "What did Joseph store up during the good years?", term: "שֶׁבַע", options: ["Grain", "Gold", "Water"], correct: 0, note: "Joseph stored grain for seven, שֶׁבַע, years of plenty, so there was food when the famine came." },
      { prompt: "Which brother of Joseph was also a son of Rachel?", term: "רָחֵל", options: ["Binyamin", "Reuven", "Yehudah"], correct: 0, note: "Rachel had two sons: Joseph, and his younger brother Binyamin, בִּנְיָמִין." },
      { prompt: "Where did Yaakov and his family move during the famine?", term: "רָעָב", options: ["Egypt", "Babylon", "Ararat"], correct: 0, note: "Because of the famine, רָעָב, the whole family came to live in Egypt, מִצְרַיִם. The next part of our story begins there." }
    ]
  }
];

let activeEra = 0;
// The unit whose piece should snap into place, and whose finish sends Ayil walking, the next time the map is drawn.
let justCompleted = "";

function isHistory(course) { return historyUnits.includes(course); }
function historyOpen(index) { return state.unlockAll || index === 0 || state.completed.includes(historyUnits[index - 1].id); }
function historyCurrent() {
  const index = historyUnits.findIndex((unit) => !state.completed.includes(unit.id));
  return index === -1 ? historyUnits.length - 1 : index;
}
function historyFinished() { return historyUnits.every((unit) => state.completed.includes(unit.id)); }

/* ---------- Map artwork ---------- */
const INK = "#4a3423";
// One jigsaw piece. A tab on the right of a piece has exactly the shape of the socket on the left of the next one.
function jigsaw(x, y, w, h, { left, right, bottom }) {
  const cy = y + h / 2;
  const cx = x + w * .84;
  let d = `M${x} ${y}H${x + w}`;
  if (right) d += `V${cy - 16}c16 0 8-20 26-20c30 0 30 72 0 72c-18 0-10-20-26-20`;
  d += `V${y + h}`;
  if (bottom) d += `H${cx + 18}c0 12 22 6 22 22c0 22-80 22-80 0c0-16 22-10 22-22`;
  d += `H${x}`;
  if (left) d += `V${cy + 16}c16 0 8 20 26 20c30 0 30-72 0-72c-18 0-10 20-26 20`;
  return d + "Z";
}
function sparkle(x, y, r, color = "#ffe08a") { return `<path d="M${x} ${y - r}Q${x + r * .15} ${y - r * .15} ${x + r} ${y}Q${x + r * .15} ${y + r * .15} ${x} ${y + r}Q${x - r * .15} ${y + r * .15} ${x - r} ${y}Q${x - r * .15} ${y - r * .15} ${x} ${y - r}Z" fill="${color}"/>`; }
function palm(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M-5 0Q2-40-3-76L6-77Q12-40 7 0Z" fill="#b98552"/><path d="M-3-12L8-14M-1-28L9-30M0-44L9-46M-1-60L8-62" fill="none" stroke-width="1.6"/><g fill="#5d9e4a"><path d="M2-76Q-26-98-46-70Q-24-80 2-72Z"/><path d="M2-76Q28-100 50-72Q28-80 2-72Z"/><path d="M2-76Q-18-116-38-104Q-14-100 0-72Z"/><path d="M2-76Q22-118 42-106Q18-100 4-72Z"/><path d="M2-76Q-20-74-28-46Q-12-66 4-72Z"/><path d="M2-76Q24-74 32-48Q16-66 0-72Z"/></g><circle cx="-3" cy="-70" r="4.5" fill="#8a5a2b"/><circle cx="6" cy="-69" r="4.5" fill="#8a5a2b"/></g>`;
}
function sheep(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M-12 0V-12M-4 0V-12M8 0V-12M15 0V-12" stroke-width="4"/><path d="M-18-12Q-26-20-18-27Q-16-37-6-34Q2-41 9-34Q20-36 20-26Q27-18 19-12Q12-6 4-11Q-6-5-18-12Z" fill="#fffaf0"/><path d="M-18-26Q-32-32-33-22Q-32-12-20-16Z" fill="#7d6553"/><circle cx="-26" cy="-23" r="1.2" fill="${INK}"/></g>`; }
function giraffe(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" fill="#f2bd57"><path d="M-14-30L-16 0H-10L-7-28ZM-2-30L-3 0H3L4-28ZM10-30L11 0H17L18-32Z"/><path d="M-16-34Q-4-44 10-42L22-92Q24-100 32-99L46-93Q49-87 42-86L32-85L22-34Q14-24-10-26Q-18-27-16-34Z"/><path d="M27-99L26-108M33-99L34-107" stroke-width="3"/><g fill="#b8742c" stroke="none"><circle cx="-6" cy="-34" r="4"/><circle cx="6" cy="-32" r="4.5"/><circle cx="15" cy="-42" r="4"/><circle cx="19" cy="-56" r="3.4"/><circle cx="23" cy="-70" r="3.2"/><circle cx="26" cy="-83" r="2.6"/></g><circle cx="35" cy="-93" r="1.8" fill="${INK}" stroke="none"/></g>`; }
function lion(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M28-22Q44-24 42-42" fill="none" stroke-width="3"/><circle cx="42" cy="-44" r="4.5" fill="#a75a22"/><path d="M-8-26Q16-34 30-24L30 0H23L21-12H4L3 0H-5Z" fill="#eeb04c"/><circle cx="-12" cy="-30" r="17" fill="#a75a22"/><circle cx="-13" cy="-29" r="10.5" fill="#f3bf62"/><g fill="${INK}" stroke="none"><circle cx="-17" cy="-31" r="1.6"/><circle cx="-9" cy="-31" r="1.6"/><path d="M-16-26H-10L-13-23Z"/></g></g>`; }
function elephant(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" fill="#9fb0ba"><path d="M-22-52Q8-70 32-48Q38-30 34 0H22L20-16H2L1 0H-11L-14-20Z"/><path d="M-14-58Q-38-62-40-38Q-44-20-50-14Q-46-8-39-13Q-30-24-28-30Q-14-26-10-40Z"/><path d="M-12-56Q6-58 4-38Q-2-24-14-34Q-20-46-12-56Z" fill="#b9c7cf"/><path d="M-30-30Q-38-24-34-18Q-28-20-26-28Z" fill="#fff8e6"/><circle cx="-28" cy="-44" r="1.9" fill="${INK}" stroke="none"/></g>`; }
function camel(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" fill="#cf9a5c"><path d="M-24-34L-26 0H-20L-15-30ZM-10-34L-10 0H-4L-2-30ZM12-34L14 0H20L22-32ZM22-34L27 0H33L30-36Z"/><path d="M-26-38Q-16-46-10-62Q-4-68 2-50Q8-66 16-62Q22-46 32-38Q34-26 18-26H-16Q-26-26-26-38Z"/><path d="M-24-32Q-42-34-42-60L-52-60Q-58-66-50-70Q-40-76-34-68Q-34-46-22-44Z"/><circle cx="-43" cy="-67" r="1.7" fill="${INK}" stroke="none"/><path d="M-12-50Q2-44 14-50L16-34Q2-28-13-34Z" fill="#b8433c"/><path d="M-12-42Q2-36 15-42" fill="none" stroke="#f6d06f" stroke-width="3"/></g>`; }
function noahScene() {
  const arcs = ["#e4574c", "#f29b3f", "#f7d64f", "#6cbf5b", "#4aa3d8", "#8a68c4"].map((color, i) => `<path d="M${52 + i * 9} 262A${158 - i * 9} ${158 - i * 9} 0 0 1 ${368 - i * 9} 262" fill="none" stroke="${color}" stroke-width="9.6" opacity=".9"/>`).join("");
  return `${arcs}
    <g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M44 262L122 168L170 218L214 120L292 222L322 190L384 262Z" fill="#8fa3b5"/><path d="M214 120L192 169L206 160L216 174L228 160L247 163Z" fill="#fff"/><path d="M122 168L106 187L118 184L126 192L139 186Z" fill="#fff"/></g>
    <path d="M28 262Q90 214 160 250Q240 206 300 246Q350 226 394 262V300H28Z" fill="#79b657"/>
    <path d="M262 268Q330 252 392 270V330Q352 340 326 318Q290 306 262 286Z" fill="#6cc3dc"/><path d="M296 284q10-6 20 0t20 0M330 304q10-6 20 0t20 0" fill="none" stroke="#e8fbff" stroke-width="3" stroke-linecap="round"/>
    <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"><path d="M112 254Q212 282 308 248Q302 320 262 326H164Q120 318 112 254Z" fill="#a8693a"/><path d="M118 276Q212 300 302 272M128 297Q212 316 292 294" fill="none" stroke-width="2"/><path d="M150 262V216H272V260Q212 274 150 262Z" fill="#c58a50"/><path d="M138 220L164 190H258L286 220Z" fill="#7e4a28"/><path d="M166 236h16v14h-16zM200 236h16v14h-16zM234 236h16v14h-16z" fill="#5a3520"/><path d="M196 326V288Q210 276 224 288V326Z" fill="#5a3520"/><path d="M196 326L182 350H222L224 326Z" fill="#c58a50"/></g>
    <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M66 340V306H78V340Z" fill="#8a5a2b"/><path d="M72 258Q98 258 98 284Q104 312 72 314Q40 312 46 284Q46 258 72 258Z" fill="#4d9a45"/></g>
    ${giraffe(268, 366, .92)}${giraffe(312, 372, .78)}${elephant(86, 424, .78)}${lion(284, 424, .76)}${sheep(150, 366, .8)}${sheep(120, 384, .7)}
    <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" transform="translate(318 132)"><path d="M-6 6Q-20-24 4-30Q4-12 16-4Q30-28 48-22Q42-2 24 8Q12 22-8 16L-26 22Z" fill="#fff"/><circle cx="-10" cy="8" r="9" fill="#fff"/><circle cx="-13" cy="6" r="1.6" fill="${INK}" stroke="none"/><path d="M-19 9L-26 12L-18 14Z" fill="#f0a53a"/><path d="M-26 12Q-36 18-44 14" fill="none"/><path d="M-32 15q-2-10-10-8q2 8 10 8zM-38 16q-4 8-12 4q4-6 12-4z" fill="#6aa84f" stroke-width="1.6"/></g>
    <path d="M40 150q-20 0-18-15q2-13 17-11q5-16 22-12q15-5 20 9q17-1 16 14q-1 15-17 15z" fill="#fff" stroke="#9cc4d6" stroke-width="2.5"/>`;
}
function avrahamScene() {
  return `${sparkle(470, 118, 9)}${sparkle(526, 84, 6)}${sparkle(590, 112, 8)}${sparkle(660, 76, 7)}${sparkle(726, 116, 9)}${sparkle(618, 62, 5)}${sparkle(764, 78, 5)}
    <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M412 262Q470 176 556 232Q640 150 720 220Q756 206 784 262Z" fill="#eebf74"/></g>
    <path d="M412 262Q500 228 590 256Q690 226 784 262V292H412Z" fill="#f6d391"/><path d="M640 186Q680 200 700 236M470 200Q500 214 512 240" fill="none" stroke="#d79f55" stroke-width="3" stroke-linecap="round"/>
    ${palm(468, 292, 1)}${palm(748, 286, .82)}
    <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"><path d="M528 330V262L598 246L668 262V330H650V280H610V330H588V280H546V330Z" fill="#7a5236"/><path d="M546 276H588V326H546ZM610 276H650V326H610Z" fill="#ffe9b8"/><path d="M506 268Q560 252 598 190Q636 252 690 268Q664 282 644 270Q622 284 598 272Q574 284 552 270Q532 282 506 268Z" fill="#e9d3a6"/><path d="M598 190Q588 240 552 270M598 190V272M598 190Q608 240 644 270" fill="none" stroke="#a9825a" stroke-width="3.5"/><path d="M598 192V178" stroke-width="4"/><path d="M506 268L488 326M690 268L708 326" fill="none" stroke-width="2"/><path d="M540 330H656L664 342H532Z" fill="#b8433c"/></g>
    ${camel(716, 366, .82)}
    <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" transform="translate(504 384)"><path d="M-24-24V-2Q0 10 24-2V-24Z" fill="#a9a39a"/><ellipse cx="0" cy="-24" rx="24" ry="8" fill="#4c8fb0"/><path d="M-24-12Q0-2 24-12M-10-17V-6M8-17V-6M-2-5V5" fill="none" stroke-width="1.8"/><path d="M-22-26V-60M22-26V-60" stroke-width="4"/><path d="M-32-58L0-76L32-58Z" fill="#a8693a"/><path d="M0-62V-38" fill="none"/><path d="M-6-40H6L4-30H-4Z" fill="#c58a50"/></g>
    <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" transform="translate(724 424)"><path d="M-26 0V-24H26V0Z" fill="#b5aea3"/><path d="M-32-24H32V-34H-32Z" fill="#cfc8bc"/><path d="M-26-12H26M-8-24V-12M10-12V0M-14-12V0" fill="none" stroke-width="1.6"/><path d="M-12-34Q-18-50-4-60Q-4-50 4-54Q16-46 10-34Z" fill="#f29b3f"/><path d="M-4-34Q-6-44 2-48Q8-42 4-34Z" fill="#ffe08a" stroke="none"/></g>`;
}
function josephScene() {
  const silo = (x, y) => `<path d="M${x - 15} ${y}V${y - 54}Q${x} ${y - 78} ${x + 15} ${y - 54}V${y}Q${x} ${y + 7} ${x - 15} ${y}Z" fill="#dca45c"/><path d="M${x - 15} ${y - 54}Q${x} ${y - 46} ${x + 15} ${y - 54}M${x - 15} ${y - 28}Q${x} ${y - 20} ${x + 15} ${y - 28}" fill="none" stroke-width="1.8"/><path d="M${x - 5} ${y + 2}V${y - 14}H${x + 5}V${y + 2}Z" fill="#7e4a28"/>`;
  const reed = (x, y) => `<path d="M${x} ${y}Q${x - 4} ${y - 24} ${x - 9} ${y - 40}M${x + 4} ${y}V${y - 48}M${x + 8} ${y}Q${x + 12} ${y - 22} ${x + 18} ${y - 36}" fill="none" stroke="#4d8a3f" stroke-width="3.4" stroke-linecap="round"/><path d="M${x - 9} ${y - 40}l-2-12M${x + 4} ${y - 48}v-13M${x + 18} ${y - 36}l5-11" stroke="#8a5a2b" stroke-width="6.5" stroke-linecap="round"/>`;
  return `<circle cx="1112" cy="112" r="30" fill="#ffd45e"/>
    <g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"><path d="M968 262L1050 160L1132 262Z" fill="#e8b765"/><path d="M1050 160L1074 262H1132Z" fill="#c99245"/><path d="M822 262L928 112L1034 262Z" fill="#f2c878"/><path d="M928 112L962 262H1034Z" fill="#d49e50"/><path d="M880 180H956M856 214H972M902 148H942" fill="none" stroke-width="1.6"/></g>
    <path d="M802 262Q900 246 990 262T1174 260V292H802Z" fill="#f6d391"/>
    <path d="M1174 292Q1080 296 1058 332Q1046 364 1100 386Q1140 404 1134 450H1174Z" fill="#5fb9d6"/><path d="M1096 330q12-6 22 0t22 0M1118 372q10-6 20 0t18 0" fill="none" stroke="#e8fbff" stroke-width="3" stroke-linecap="round"/>
    <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">${silo(870, 344)}${silo(906, 336)}${silo(942, 344)}</g>
    ${palm(1010, 322, .8)}${reed(1060, 372)}${reed(1088, 420)}${reed(1146, 346)}`;
}
const historyPieces = [
  { x: 28, top: "#8cc665", side: "#6b4a2b", edges: { right: true, bottom: true }, scene: noahScene },
  { x: 412, top: "#f3cf8c", side: "#a06f3c", edges: { left: true, right: true, bottom: true }, scene: avrahamScene },
  { x: 796, top: "#f0cb88", side: "#a06f3c", edges: { left: true, bottom: true }, scene: josephScene }
];
function historyPiece(index) {
  const piece = historyPieces[index];
  const unit = historyUnits[index];
  const done = state.completed.includes(unit.id);
  const open = historyOpen(index);
  const shape = jigsaw(piece.x, 262, 384, 226, piece.edges);
  const mode = done ? "done" : open ? "open" : "locked";
  return `<g class="map-piece ${mode} ${justCompleted === unit.id ? "snapping" : ""}" style="--step:${index}">
    <path d="${shape}" transform="translate(0 20)" fill="${piece.side}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" class="piece-side"/>
    <path d="${shape}" fill="${piece.top}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" class="piece-top"/>
    ${done ? `<path d="${shape}" class="piece-glow"/>` : ""}
    <g class="piece-scene">${piece.scene()}</g>
  </g>`;
}
function historyTrail() {
  return `<g class="map-trail" stroke-linejoin="round"><path d="M214 446Q300 470 372 440Q412 424 452 440Q520 470 604 446" fill="none" stroke="#8d6a43" stroke-width="27" stroke-linecap="round"/><path d="M214 446Q300 470 372 440Q412 424 452 440Q520 470 604 446" fill="none" stroke="#dcb885" stroke-width="20" stroke-linecap="round"/><g fill="#a99b88" stroke="#75654f" stroke-width="1.5"><ellipse cx="300" cy="458" rx="7" ry="4"/><ellipse cx="336" cy="450" rx="6" ry="4"/><ellipse cx="490" cy="452" rx="7" ry="4"/><ellipse cx="526" cy="460" rx="6" ry="3.6"/></g>
    <g stroke="${INK}" stroke-width="2.2"><path d="M366 430Q412 404 458 430L460 452Q412 426 364 452Z" fill="#b57a43"/><path d="M380 423L379 445M396 417V438M412 415V436M428 417V438M444 423L445 445" fill="none"/><path d="M366 432V406M412 416V390M458 432V406" stroke-width="4.5"/><path d="M366 409Q390 404 412 393Q434 404 458 409" fill="none" stroke="#7e4a28" stroke-width="3"/></g>
    <g stroke="${INK}" stroke-width="2.2" transform="translate(352 404)"><path d="M-3 14V-46H4V14Z" fill="#8a5a2b"/><path d="M-36-50H34L48-38L34-26H-36Z" fill="#d39a5b"/><text x="2" y="-33" text-anchor="middle" stroke="none" fill="#43290f" font-size="14" font-weight="800">To Canaan</text></g></g>`;
}

/* ---------- Ayil on the map ---------- */
function explorer(outfit, mood = "") { return `<div class="explorer ${mood}" style="--outfit:url('ayil-${outfit}.webp')" role="img" aria-label="Ayil the explorer"></div>`; }

/* ---------- Page ---------- */
function historyEraNav() {
  return `<nav class="era-nav" aria-label="Eras of Jewish history">${historyEras.map((era, i) => `<button class="era-pill" data-era="${i}" aria-pressed="${i === activeEra}">${era}</button>`).join("")}</nav>`;
}
function renderHistory() {
  document.getElementById("app-view").className = "view-wrap history-view";
  if (activeEra) {
    return `${historyEraNav()}<div class="era-soon">${explorer("explorer", "searching")}<div><h1>${historyEras[activeEra]}</h1><p>Ayil is still scouting this part of the map. For now, piece together the Torah Era.</p><button class="check-button" data-era="0">Back to the Torah Era</button></div></div>`;
  }
  const current = historyCurrent();
  const unit = historyUnits[current];
  const cameFrom = historyUnits.findIndex((item) => item.id === justCompleted);
  const walking = cameFrom !== -1 && cameFrom < current;
  return `${historyEraNav()}
    <div class="history-heading"><div><span>UNIT ${current + 1}:</span><h1>${unit.title}</h1><p>${unit.subtitle}</p></div><button class="guide-button" data-action="history-guide">Guide</button></div>
    <div class="map-scroll" tabindex="0" role="region" aria-label="Torah Era puzzle map"><div class="history-map">
      <svg viewBox="0 0 1210 548" aria-hidden="true">${[2, 1, 0].map(historyPiece).join("")}${historyTrail()}</svg>
      ${historyUnits.map((item, i) => {
        const done = state.completed.includes(item.id);
        const open = historyOpen(i);
        return `<div class="map-stop ${done ? "done" : open ? "open" : "locked"}" style="--x:${(220 + i * 384) / 12.1}%">
          ${done ? `<span class="map-badge">★ COMPLETE ✓</span>` : ""}
          <button class="map-node" ${open ? `data-start="${item.id}"` : "disabled"} aria-label="${open ? `${done ? "Replay" : "Start"} unit ${i + 1}, ${item.title}` : `Unit ${i + 1}, ${item.title}, locked`}">${done ? "✓" : open ? "Go" : "🔒"}</button>
          <div class="map-label"><span>UNIT ${i + 1}</span><strong>${item.title}</strong><small>${done ? "Complete" : open ? "Ready to learn" : "Locked"}</small></div>
        </div>`;
      }).join("")}
      <div class="map-guide ${walking ? "walking" : ""}" style="--x:${(118 + current * 384) / 12.1}%;--from:${(118 + Math.max(0, cameFrom) * 384) / 12.1}%">${explorer(unit.outfit, walking ? "walk" : historyFinished() ? "party" : "")}</div>
    </div></div>`;
}
// Runs after the map is on the page: brings the current piece into view on small screens and shows the prompt once per unit.
function afterHistory() {
  const scroller = document.querySelector(".map-scroll");
  if (!scroller) return;
  const current = historyCurrent();
  const map = scroller.firstElementChild;
  scroller.scrollLeft = map.offsetWidth * (220 + current * 384) / 1210 - scroller.clientWidth / 2;
  const step = historyFinished() ? historyUnits.length : current;
  const fresh = state.historyPrompt < step;
  const wait = justCompleted && !matchMedia("(prefers-reduced-motion: reduce)").matches ? 2300 : 0;
  justCompleted = "";
  if (!fresh) return;
  setTimeout(() => {
    if (activeView !== "history" || activeCourse || activeEra || document.querySelector("dialog[open]")) return;
    state.historyPrompt = step;
    saveState();
    openHistoryPrompt();
  }, wait);
}
function openHistoryPrompt() {
  const dialog = document.getElementById("history-dialog");
  const current = historyCurrent();
  const unit = historyUnits[current];
  const finished = historyFinished();
  const text = finished
    ? "You’ve completed every unit of the <b>Torah Era</b>! The whole puzzle fits together. You can replay any unit from the map."
    : `${current ? `You’ve completed <b>Unit ${current}: ${historyUnits[current - 1].title}</b>! Now, tap` : "Tap"} <b>‘GO’</b> on <b>Unit ${current + 1}</b> ${unit.invite}.`;
  dialog.innerHTML = `<button class="prompt-skip" data-action="history-close">Skip ✕</button><h2><span aria-hidden="true">📜</span> Jewish History Adventure <span aria-hidden="true">⭐</span></h2>
    <div class="prompt-body"><div class="prompt-badge">${explorer(unit.outfit, "still")}</div><div><p>Each completed unit pieces together the puzzle of Jewish History!</p><p>${text}</p></div></div>
    <button class="prompt-start" ${finished ? `data-action="history-close"` : `data-start="${unit.id}"`}>${finished ? "See the map" : `Start Unit ${current + 1} ›`}</button>`;
  dialog.showModal();
  dialog.querySelector(".prompt-start").focus();
}
function handleHistoryClick(target) {
  if (target.dataset.era) { activeEra = Number(target.dataset.era); render(); document.querySelector(`.era-pill[data-era="${activeEra}"]`).focus({ preventScroll: true }); return true; }
  if (target.dataset.action === "history-guide") { openHistoryPrompt(); return true; }
  if (target.dataset.action === "history-close") { document.getElementById("history-dialog").close(); return true; }
  return false;
}
