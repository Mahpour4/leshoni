// The style of each community: how Hebrew is spelled out, how names are written, and which words a translation uses.
// The teacher picks one in Settings. base is the pronunciation it uses in {Standard|Ashkenaz|Sephardi|Teimani} text.
const communityStyles = [
  { id: "standard", base: "standard", label: "Standard", about: "Hebrew names, plain English translation" },
  { id: "yeshivish", base: "ashkenaz", label: "Yeshivish", about: "Ashkenaz pronunciation, with the Hebrew term beside the English" },
  { id: "ashkenaz", base: "ashkenaz", label: "Ashkenaz", about: "Ashkenaz pronunciation, plain English translation" },
  { id: "modern-orthodox", base: "standard", label: "Modern Orthodox", about: "Israeli-style pronunciation, with common Hebrew terms" },
  { id: "conservative", base: "standard", label: "Conservative", about: "Israeli-style pronunciation, English names and terms" },
  { id: "sephardi", base: "sephardi", label: "Sephardi", about: "Sephardi pronunciation and Hebrew names" },
  { id: "teimani", base: "teimani", label: "Teimani", about: "Teimani pronunciation and names" }
];
function communityStyle() { return communityStyles.find((style) => style.id === state.wording) || communityStyles[0]; }
// How the lessons write a word (more than one way is split by /), then the word in each style, in the order above.
// An empty one is the same as Standard.
const nameTable = `
Avraham|Avraham|Avrohom|Avrohom||Abraham||Avrohom
Avram|Avram|Avrom|Avrom||Abram||Avrom
Yitzchak|Yitzchak|Yitzchok|Yitzchok||Isaac||Yishoq
Yaakov|Yaakov||||Jacob||Ya’aqov
Joseph/Yosef|Yosef||||Joseph||
Moshe|Moshe||||Moses||
Aharon|Aharon||||Aaron||
Sarah|Sarah|Soroh|Soroh||||Soroh
Sarai|Sarai|Sorai|Sorai||||Sorai
Rivkah|Rivkah||||Rebecca||Rivqoh
Rachel|Rachel|Rochel|Rochel||||Rohel
Leah|Leah||||||Le’oh
Kayin|Kayin||||Cain||Qayin
Hevel|Hevel||||Abel||
Chavah|Chavah||||Eve||Hawoh
Esav|Esav|Eisav|Eisav||Esau||Esow
Noah/Noach|Noach||||Noah||Noah
Cham|Cham||||Ham||Ham
Yefet|Yefet|Yefes|Yefes||Japheth||Yefeth
Sheis|Shet|Sheis|Sheis||Seth||Sheth
Cheis|Chet|Cheis|Cheis||Heth||Heth
Chanoch|Chanoch||||Enoch||Hanokh
Lemech|Lemech||||Lamech||
Efrayim|Efrayim||||Ephraim||
Menashe|Menashe||||Manasseh||
Yehudah|Yehudah||||Judah||
Reuven|Reuven||||Reuben||
Binyamin|Binyamin|Binyomin|Binyomin||Benjamin||Binyomin
Naftali|Naftali|Naftoli|Naftoli||||
Zevulun|Zevulun||||Zebulun||
Leviim/Levi’im|Levi’im||||Levites||
Kalev|Kalev|Kolev|Kolev||Caleb||
Korach|Korach||||Korah||
Bilam|Bilam|Bilom|Bilom||Balaam||
Yehoshua|Yehoshua||||Joshua||
Elazar|Elazar||||Eleazar||
Itamar|Itamar|Isomor|Isomor||Ithamar||
Avihu|Avihu||||Abihu||
Netanel|Netanel|Nesanel|Nesanel||Nethanel||Nethanel
Avimelech|Avimelech||||Abimelech||
Sedom|Sedom||||Sodom||
Moav|Moav||||Moab||
Gilad|Gilad|Gilod|Gilod||Gilead||
Kenaan|Kenaan||||Canaan||
Pharaoh|Pharaoh|Paroh|||||
Yisro|Yitro|Yisro|Yisro||Jethro||Yithro
Bavel|Bavel||||Babylon||
Yisrael|Yisrael||||Israel||
Yerushalayim|Yerushalayim||||Jerusalem||
David|David|Dovid|Dovid||||Dawid
Shaul|Shaul||||Saul||
Shlomo|Shlomo||||Solomon||
Shmuel|Shmuel||||Samuel||
Yarden|Yarden||||Jordan||
Yirmiyahu|Yirmiyahu||||Jeremiah||
Yeshayahu|Yeshayahu||||Isaiah||
Yechezkel|Yechezkel||||Ezekiel||Yehezqel
Ashur|Ashur||||Assyria||
Yoav|Yoav||||Joab||
Yonatan|Yonatan|Yonasan|Yonasan||Jonathan||Yonathan
Avshalom|Avshalom|Avsholom|Avsholom||Absalom||Avsholom
Shomron|Shomron||||Samaria||
Tziyon|Tziyon||||Zion||Siyon
Yeravam|Yeravam|Yerovom|Yerovom||Jeroboam||Yerov’om
Rechavam|Rechavam|Rechovom|Rechovom||Rehoboam||
Chizkiyahu|Chizkiyahu||||Hezekiah||Hizqiyohu
Achav|Achav||||Ahab||
Eliyahu|Eliyahu||||Elijah||
Avner|Avner||||Abner||
Lavan|Lavan|Lovon|Lovon||Laban||Lovon
Midyan|Midyan|Midyon|Midyon||Midian||
Tzidkiyahu|Tzidkiyahu||||Zedekiah||Sidqiyohu
Chevron|Chevron||||Hebron||Hevron
Levanon|Levanon|Levonon|Levonon||Lebanon||Levonon
Nevuchadnetzar|Nevuchadnetzar||||Nebuchadnezzar||
Yehu|Yehu||||Jehu||
Yehoshafat|Yehoshafat||||Jehoshaphat||
Yishmael|Yishmael||||Ishmael||
Yericho|Yericho||||Jericho||
Gidon|Gidon||||Gideon||
Damesek|Damesek||||Damascus||
Shimon|Shimon||||Simeon||
Sichon|Sichon||||Sihon||Sihon
Yoshiyahu|Yoshiyahu||||Josiah||
Shimshon|Shimshon||||Samson||
Yissachar|Yissachar||||Issachar||
Cheshbon|Cheshbon||||Heshbon||Heshbon
Yizre’el|Yizre’el||||Jezreel||
Tzor|Tzor||||Tyre||Sor
Yishai|Yishai||||Jesse||
Yehoyakim|Yehoyakim||||Jehoiakim||
Tzadok|Tzadok|Tzodok|Tzodok||Zadok||Sodoq
Yoash|Yoash||||Joash||
Gedalyahu|Gedalyahu||||Gedaliah||
Yiftach|Yiftach||||Jephthah||Yiftah
Achaz|Achaz||||Ahaz||
Natan|Natan|Noson|Noson||Nathan||Nothon
Givon|Givon||||Gibeon||
Evyatar|Evyatar|Evyasar|Evyasar||Abiathar||Evyathor
Izevel|Izevel||||Jezebel||
Michah|Michah||||Micah||
Azzah|Azzah||||Gaza||
Tzidon|Tzidon||||Sidon||Sidon
Amorah|Amorah||||Gomorrah||
Yonah|Yonah||||Jonah||
Manoach|Manoach||||Manoah||Manoah
Pinchas|Pinchas||||Phinehas||
Chorev|Chorev||||Horeb||Horev
Avigayil|Avigayil||||Abigail||
Nadav|Nadav|Nodov|Nodov||Nadab||Nodov
Charan|Charan||||Haran||Horon
Devorah|Devorah||||Deborah||
Channah|Channah||||Hannah||Hannoh
Golyat|Golyat|Golyas|Golyas||Goliath||Golyath
Yoel|Yoel||||Joel||
Hoshea|Hoshea||||Hosea||
Chaggai|Chaggai||||Haggai||Haggai
Zecharyah|Zecharyah||||Zechariah||
Avishai|Avishai||||Abishai||
Yehoyada|Yehoyada||||Jehoiada||
Chiram|Chiram||||Hiram||Hirom
Betzalel|Betzalel||||Bezalel||Besalel
Mishkan|Mishkan||||Tabernacle||
Shabbatot|Shabbatot|Shabbosos|Shabbosos||Sabbaths||Shabbothoth
Holy Temple|Holy Temple|Beis Hamikdash||Beit Hamikdash|||
the Holy One, blessed is He|the Holy One, blessed is He|Hakadosh Baruch Hu|||||
Shabbat/Shabbos|Shabbat|Shabbos|Shabbos||||Shabboth
Pesach|Pesach||||Passover||
Hashem|Hashem||||God||
God|God|Hashem|Hashem|Hashem||Hashem|Hashem
kohen/Kohen|kohen||||priest||
kohanim|kohanim||||priests||
mitzvah|mitzvah||||commandment||misvah
pasuk|pasuk||||verse||
rebbe|rabbi|rebbe|rebbe||||mori
Rabbis|Rabbis|||||Hachamim|
Our tradition teaches|Our tradition teaches|Chazal teach|||||
our first Patriarch|our first Patriarch|the first of our Avos|||||
four Matriarchs|four Matriarchs|four Imahos|||||
`;
// Used only for the meanings in the word banks. The English stays beside a Hebrew term, so that every word is still translated.
const termTable = `
commandment|commandment|mitzvah (commandment)||mitzvah (commandment)||mitzvah (commandment)|misvah (commandment)
commandments|commandments|mitzvos (commandments)||mitzvot (commandments)||mitzvot (commandments)|misvoth (commandments)
blessing|blessing|brachah (blessing)||berachah (blessing)||berachah (blessing)|berokhoh (blessing)
blessings|blessings|brachos (blessings)||berachot (blessings)||berachot (blessings)|berokhoth (blessings)
covenant|covenant|bris (covenant)||brit (covenant)||berit (covenant)|berith (covenant)
prayer|prayer|tefillah (prayer)||tefillah (prayer)||tefillah (prayer)|tefilloh (prayer)
prays|prays|davens (prays)|||||
verse|verse|pasuk (verse)||pasuk (verse)||pasuk (verse)|pasuq (verse)
verses|verses|pesukim (verses)||pesukim (verses)||pesukim (verses)|pesuqim (verses)
burnt offering|burnt offering|olah (burnt offering)|||||
burnt offerings|burnt offerings|olos (burnt offerings)|||||
rising offering|rising offering|olah (rising offering)|||||
rising offerings|rising offerings|olos (rising offerings)|||||
sin offering|sin offering|chatas (sin offering)|||||
guilt offering|guilt offering|asham (guilt offering)|||||
flour offering|flour offering|minchah (flour offering)|||||
peace offerings|peace offerings|shelamim (peace offerings)|||||
drink offerings|drink offerings|nesachim (drink offerings)|||||
fire offering|fire offering|isheh (fire offering)|||||
Pesach offering|Pesach offering|korban Pesach (Pesach offering)||korban Pesach (Pesach offering)|||
offering|offering|korban (offering)||korban (offering)|||
offerings|offerings|korbanos (offerings)||korbanot (offerings)|||
altar|altar|mizbei’ach (altar)|||||
altars|altars|mizbechos (altars)|||||
ark|ark|teivah (ark)|||||
holy ark|holy ark|aron (holy ark)||aron (holy ark)||aron (holy ark)|oron (holy ark)
statute|statute|chok (statute)|||||
statutes|statutes|chukim (statutes)|||||
tribe|tribe|shevet (tribe)|||||
angel|angel|malach (angel)|||||
prophet|prophet|navi (prophet)|||||
stranger|stranger|ger (stranger)|||||
tithe|tithe|maaser (tithe)|||||
impure|impure|tamei (impure)|||||
pure|pure|tahor (pure)|||||
righteousness|righteousness|tzedakah (righteousness)|||||
`;
// The parshiyos keep their Hebrew names in every style; only the Teimani spelling is different.
const parashaTeimani = { "Bereishit": "Bereshith", "Shemot": "Shemoth", "Toldot": "Toldoth", "Bechukotai": "Bechukothai", "Acharei Mot": "Acharei Moth", "Matot": "Matoth", "Chukat": "Chukath", "Vezot Haberachah": "Vezoth Haberachah", "Yitro": "Yithro" };
const parashaAshkenaz = { "Yitro": "Yisro", "Beha’alotcha": "Beha’aloscha", "Va’etchanan": "Va’eschanan", "Ki Tisa": "Ki Sisa", "Ki Teitzei": "Ki Seitzei", "Ki Tavo": "Ki Savo" };
function styleTable(text) {
  const words = new Map();
  text.trim().split("\n").forEach((line) => {
    const [forms, ...styles] = line.split("|");
    forms.split("/").forEach((form) => words.set(form, communityStyles.map((_, i) => styles[i] || styles[0])));
  });
  // Longer ones first, so that “burnt offering” is found before “offering.”
  const all = [...words.keys()].sort((a, b) => b.length - a.length).join("|");
  // An “a” or “an” in front is changed to suit the new word.
  return { words, find: new RegExp(`(\\b[Aa]n? )?(?<![\\w’])(${all})(?![\\w])`, "g") };
}
const styledNames = styleTable(nameTable);
const styledTerms = styleTable(termTable);
function restyle(text, table) {
  const i = communityStyles.indexOf(communityStyle());
  return text.replace(table.find, (whole, article, word) => {
    const now = table.words.get(word)[i];
    if (now === word) return whole;
    return (article ? `${article[0]}${/^[aeiou]/i.test(now) ? "n" : ""} ` : "") + now;
  });
}
function styleNames(text) { return restyle(text, styledNames); }
// The meaning of a word in one of the word banks.
function styleMeaning(text) {
  return styleNames(restyle(text, styledTerms))
    .replace(/\(([^()]*) \([^()]*\)\)/g, "($1)") // “made (a bris (covenant))” is only “made (a bris)”
    .replace(/ \(([^()]*)\) of\b/g, " of ($1 of)"); // “korban (offering) of” is “korban of (offering of)”
}
function styleParasha(name) {
  const { base } = communityStyle();
  return (base === "teimani" ? parashaTeimani[name] : base === "ashkenaz" ? parashaAshkenaz[name] : "") || name;
}
function parashaTitle(name) { return `${{ ashkenaz: "Parshas", teimani: "Parashath" }[communityStyle().base] || "Parashat"} ${styleParasha(name)}`; }

// A number in Hebrew letters: 28 is כח. 15 and 16 are written טו and טז.
function hebrewNumber(value) {
  let left = Number(value), letters = "";
  for (const [worth, letter] of [[100, "ק"], [90, "צ"], [80, "פ"], [70, "ע"], [60, "ס"], [50, "נ"], [40, "מ"], [30, "ל"], [20, "כ"], [10, "י"], [9, "ט"], [8, "ח"], [7, "ז"], [6, "ו"], [5, "ה"], [4, "ד"], [3, "ג"], [2, "ב"], [1, "א"]]) {
    while (left >= worth) { letters += letter; left -= worth; }
  }
  return letters.replace(/יה$/, "טו").replace(/יו$/, "טז");
}
// Where a pasuk is. Conservative uses numbers, as in Genesis 28:20. Every other style uses letters, as in Bereishis כח:כ.
function perekName(perek) { return communityStyle().id === "conservative" ? String(perek) : hebrewNumber(perek); }
function versePlace(perek, pasuk) {
  const place = `${perekName(perek)}:${perekName(pasuk)}`;
  return communityStyle().id === "conservative" ? place : `<span class="verse-place" lang="he" dir="rtl">${place}</span>`;
}

/* ---------- Tznius rules ---------- */
// When they are on, lessons, the dictionary and typing leave out words about touch and romance, intimacy, private parts of the body and underclothes,
// and words like boy, girl, man and woman. The plainest of these words are not in the dictionary at all, whether the rules are on or off.
// They turn on by themselves with the Yeshivish style, until the teacher chooses. The teacher can add words of their own, in English or Hebrew.
const tzniusRule = /\b(kiss\w*|hug\w*|embrac\w*|cuddl\w*|caress\w*|fondl\w*|snuggl\w*|boys?|girls?|m[ae]n|wom[ae]n|lady|ladies|maidens?|damsels?|virgins?|young wom[ae]n|adult male|boyfriends?|girlfriends?|romance|romantic|in love|fall in love|lovers?|beloved|sweethearts?|darling|flirt\w*|dating|bachelor(?!['’]s)\w*|spinster|bride|bridal|concubines?|breasts?|bosoms?|bath(e|es|ed|ing)|actress|dancer|singer, female|policewoman|princess|adulter\w*|harlot\w*|prostitut\w*|whor\w*|brothels?|mistress|lewd\w*|lust\w*|seduc\w*|promiscu\w*|erotic\w*|immodest\w*|nakedness|naked|nud(e|ity)|undress\w*|unclothed|strip(ped)? naked|sex(y|es|ual\w*)?|intercourse|intimacy|intimate|lie with|lay with|lain with|rap(e|ed|es|ist|ing)|molest\w*|incest\w*|sodom(y|ite)\w*|homosexual\w*|lesbian\w*|gay|transgender\w*|penis\w*|vagina\w*|genital\w*|testic\w*|scrotum|foreskins?|semen|sperm\w*|seminal|emission of seed|nipples?|teats?|udders?|cleavage|womb|uterus|ovar(y|ies)|buttocks?|backside|hind parts|loins?|groin|crotch|private parts|privates|thighs?|hips?|menstru\w*|pregnan\w*|conceiv(e|ed|es|ing)|suckl\w*|breastfe\w*|in labor|underwear|undergarments?|panties|bras?|brassieres?|lingerie|bikinis?|swimsuits?|bathing suits?|falling in love|love affairs?)\b/i;
function tzniusOn() { return state.tznius === "" ? communityStyle().id === "yeshivish" : state.tznius === "on"; }
let ownRules = { from: null, words: [] };
function allowedMeaning(meaning, hebrew = "") {
  if (!tzniusOn()) return true;
  if (ownRules.from !== state.tzniusWords) ownRules = { from: state.tzniusWords, words: state.tzniusWords.split(/[,\n]/).map((word) => word.trim().toLowerCase()).filter(Boolean) };
  if (tzniusRule.test(meaning)) return false;
  const plain = hebrew.replace(/[\u0591-\u05c7]/g, "");
  return !ownRules.words.some((word) => (/[\u05d0-\u05ea]/.test(word) ? plain === word.replace(/[\u0591-\u05c7]/g, "") : ` ${meaning.toLowerCase().replace(/[^a-z']+/g, " ")} `.includes(` ${word} `)));
}
const allowedWord = (word) => allowedMeaning(word[1], word[0]);

/* ---------- Teacher settings ---------- */
// The code only keeps students from changing these settings by accident. It is saved on this device and is not a real password.
// If it is forgotten, open the app with #reset-teacher-code at the end of the address.
let teacherOpen = false;
if (location.hash === "#reset-teacher-code") {
  try {
    const saved = JSON.parse(localStorage.getItem("leshoni-progress"));
    if (saved) localStorage.setItem("leshoni-progress", JSON.stringify({ ...saved, teacherCode: "" }));
  } catch { /* nothing saved */ }
}
function teacherLocked() { return Boolean(state.teacherCode) && !teacherOpen; }
function styleSample(id) {
  const saved = state.wording;
  state.wording = id;
  const sample = [styleNames("Yitzchak"), styleNames("Moshe"), styleNames("Shabbat"), styleMeaning("covenant")].join(" · ");
  state.wording = saved;
  return sample;
}
function teacherCard() {
  const locked = teacherLocked();
  const code = `<input id="teacher-code" type="text" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="4 numbers" aria-label="Teacher code" />`;
  return `<div class="simple-card teacher-card"><h2>Teacher settings</h2>
    <p>Choose your group’s style. It sets the pronunciation, names and translations in every lesson on this device.</p>
    <div class="style-options" role="group" aria-label="Community style">${communityStyles.map((style) => `<button class="style-option" data-wording="${style.id}" aria-pressed="${state.wording === style.id}" ${locked ? "disabled" : ""}><strong>${style.label}</strong><span>${style.about}</span><em>${styleSample(style.id)}</em></button>`).join("")}</div>
    <h3>Question types</h3>
    <p>Turn a type off to leave it out of the lessons. Aleph-beis, nikud and the short lessons are always multiple choice.</p>
    <div class="type-options">${questionTypes.filter((type) => isModernSide() || !type.modern).map(({ id, label, where }) => `<button class="type-option" data-type="${id}" role="switch" aria-checked="${typeOn(id)}" ${locked ? "disabled" : ""}><span><strong>${label}</strong><small>${where}</small></span><b>${typeOn(id) ? "ON" : "OFF"}</b></button>`).join("")}</div>
    <h3>Tznius rules</h3>
    <p>Leaves out words about touch, romance and intimacy, private parts of the body and underclothes, and words like boy, girl, man and woman, on both sides of the app. On by itself with the Yeshivish style.</p>
    <div class="type-options"><button class="type-option" data-action="tznius-switch" role="switch" aria-checked="${tzniusOn()}" ${locked ? "disabled" : ""}><span><strong>Tznius rules</strong><small>${state.tznius === "" ? "Following the style" : "Chosen by the teacher"}</small></span><b>${tzniusOn() ? "ON" : "OFF"}</b></button></div>
    ${tzniusOn() ? `<label class="rule">Also leave out these words, with commas between them (English or Hebrew)<input id="tznius-words" class="rule-words" type="text" autocomplete="off" maxlength="1500" value="${escapeText(state.tzniusWords)}" placeholder="For example: dance, party" ${locked ? "disabled" : ""} /></label>` : ""}
    ${isModernSide() ? `<h3>Starting lesson</h3><p>Opens every lesson up to this one, for a student who already knows some Hebrew.</p><div class="plan-grades" role="group" aria-label="Starting lesson">${modernGradeIds.map((id, i) => `<button class="teacher-button" data-start-grade="${i}" aria-pressed="${state.modernStart === i}" ${locked ? "disabled" : ""}>${i + 1}</button>`).join("")}</div>` : ""}
    <h3>Reporting questions</h3>
    <p>Puts “Something wrong with this question?” under each lesson question, where students can write what is wrong.</p>
    <div class="type-options"><button class="type-option" data-action="report-switch" role="switch" aria-checked="${state.reportButton}" ${locked ? "disabled" : ""}><span><strong>Report button</strong><small>Every lesson</small></span><b>${state.reportButton ? "ON" : "OFF"}</b></button></div>
    <div class="teacher-lock">${locked
      ? `<span>Locked by the teacher.</span>${code}<button class="teacher-button" data-action="teacher-unlock">Unlock</button>`
      : state.teacherCode
        ? `<span>Unlocked for now.</span><button class="teacher-button" data-action="teacher-relock">Lock again</button><button class="teacher-button" data-action="teacher-remove">Remove the code</button>`
        : `<span>Keep students from changing these:</span>${code}<button class="teacher-button" data-action="teacher-lock">Lock with a code</button>`}</div></div>`;
}
function handleTeacherClick(target) {
  const { action, wording, type } = target.dataset;
  if (type) {
    if (teacherLocked()) return true;
    if (typeOn(type) && questionTypes.filter(({ id, modern }) => typeOn(id) && (isModernSide() || !modern)).length === 1) { showToast("Keep at least one type on."); return true; }
    state.typesOff = typeOn(type) ? [...state.typesOff, type] : state.typesOff.filter((id) => id !== type);
    saveState();
    render();
    document.querySelector(`[data-type="${type}"]`).focus({ preventScroll: true });
    return true;
  }
  if (target.dataset.startGrade !== undefined) {
    if (teacherLocked()) return true;
    state.modernStart = Number(target.dataset.startGrade);
    saveState();
    render();
    document.querySelector(`[data-start-grade="${state.modernStart}"]`).focus({ preventScroll: true });
    return true;
  }
  if (action === "tznius-switch") {
    if (teacherLocked()) return true;
    state.tznius = tzniusOn() ? "off" : "on";
    saveState();
    render();
    document.querySelector("[data-action=tznius-switch]").focus({ preventScroll: true });
    return true;
  }
  if (action === "report-switch") {
    if (teacherLocked()) return true;
    state.reportButton = !state.reportButton;
    saveState();
    render();
    document.querySelector("[data-action=report-switch]").focus({ preventScroll: true });
    return true;
  }
  if (wording) {
    if (teacherLocked()) return true;
    state.wording = wording;
    applyWording();
    showToast(`Style: ${communityStyle().label}`);
  } else if (action === "teacher-lock") {
    const code = document.getElementById("teacher-code").value.trim();
    if (!/^\d{4}$/.test(code)) { showToast("Choose a code of 4 numbers."); return true; }
    state.teacherCode = code;
    teacherOpen = false;
    showToast("Locked. Keep the code somewhere safe.");
  } else if (action === "teacher-unlock") {
    if (document.getElementById("teacher-code").value.trim() !== state.teacherCode) { showToast("That is not the code."); return true; }
    teacherOpen = true;
  } else if (action === "teacher-relock") teacherOpen = false;
  else if (action === "teacher-remove") { state.teacherCode = ""; teacherOpen = false; }
  else return false;
  saveState();
  render();
  if (wording) document.querySelector(`.style-option[data-wording="${wording}"]`)?.focus({ preventScroll: true });
  return true;
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.id === "teacher-code") document.querySelector("[data-action=teacher-unlock], [data-action=teacher-lock]")?.click();
});
document.addEventListener("change", (event) => {
  if (event.target.id !== "tznius-words" || teacherLocked()) return;
  state.tzniusWords = event.target.value;
  saveState();
  showToast("Saved. These words are left out from now on.");
});
