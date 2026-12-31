/* ---------- Question log ---------- */
// Two lists, saved on this device: questions somebody marked as wrong ("fix"), and questions the learner answered wrong ("missed").
// The log keeps a copy of each question as it was shown, because most questions are made fresh each time.
// The app cannot change its own files, so the log is copied or downloaded and given to whoever edits the questions.
const LOG_KEY = "leshoni-question-log";
const MISSED_KEPT = 200; // The newest ones. Marked questions are all kept.
const logLists = {
  fix: { name: "Marked to fix", empty: "Nothing is marked yet. In a lesson, tap “Something wrong with this question?” under a question to add it here. The teacher settings can turn that button on or off." },
  missed: { name: "Answered wrong", empty: "No wrong answers yet. A question lands here by itself when it is answered wrong in a lesson." }
};
let logList = "fix";
let clearAsked = false; // "Clear" needs a second tap
let questionLog = [];
readLog();

// Read again before every change, so a log that was added to in another tab is never written over.
function readLog() {
  try {
    const saved = JSON.parse(localStorage.getItem(LOG_KEY));
    if (Array.isArray(saved)) questionLog = saved;
  } catch { /* keep what is here */ }
}
function saveLog() {
  let missedLeft = MISSED_KEPT;
  questionLog = questionLog.filter((entry) => entry.list === "fix" || missedLeft-- > 0);
  try { localStorage.setItem(LOG_KEY, JSON.stringify(questionLog)); }
  catch { showToast("This device is out of space, so the log was not saved."); }
}
const escapeText = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// A question's text without its HTML. A missing letter shows as ___, and an underlined letter goes in [ ].
function plainText(html) {
  const page = document.createElement("template");
  page.innerHTML = String(html ?? "").replace(/<br\s*\/?>/g, " ");
  page.content.querySelectorAll(".game-blank").forEach((blank) => blank.replaceWith("___"));
  page.content.querySelectorAll(".asked").forEach((letter) => letter.replaceWith(`[${letter.textContent}]`));
  return page.content.textContent.replace(/\s+/g, " ").trim();
}
function rightAnswer(question) {
  if (question.answerText) return question.answerText;
  if (question.kind === "sort") return question.items.map((item) => `${plainText(item.word)} = ${plainText(question.groups[item.group])}`).join("; ");
  if (question.kind === "match" || question.kind === "swap") return question.items.map((item) => `${plainText(item.word)} = ${plainText(item.answer)}`).join("; ");
  if (question.kind === "build") return question.answer;
  if (question.kind === "hunt") return `Every ${question.target}, on this board: ${question.items.join(" ")}`;
  if (question.kind === "race") return question.order.join(" ");
  if (question.kind === "type") return [...new Set(question.accept.map(plainText))].join(" / ");
  return plainText(question.options[question.correct]);
}
function givenAnswer(question) {
  if (question.kind === "sort") return question.items.map((item, i) => `${plainText(item.word)} = ${plainText(question.groups[game.sorted[i]])}`).join("; ");
  if (question.kind === "match") return question.items.map((item, i) => `${plainText(item.word)} = ${plainText(question.items[game.pairs[i]].answer)}`).join("; ");
  if (question.kind === "swap") return question.items.map((item, i) => `${plainText(item.word)} = ${plainText(question.items[game.order[i]].answer)}`).join("; ");
  if (question.kind === "build") return game.built.map((i) => question.tiles[i]).join(question.wide ? " " : "");
  if (question.kind === "hunt" || question.kind === "race") return game.picked.map((i) => question.items[i]).join(" ");
  if (question.kind === "type") return game.typed.trim();
  return plainText(question.options[selectedAnswer]);
}
// The question on the screen now, ready to go in the log.
function questionCopy() {
  const question = lesson[questionIndex];
  return {
    unit: plainText(activeCourse.title), unitId: activeCourse.id, level: activeLevel === null ? "" : plainText(lessonName()), levelIndex: activeLevel,
    style: communityStyle().label, type: plainText(question.cue || "Multiple choice"), prompt: plainText(question.prompt), term: plainText(question.term),
    options: question.kind ? [] : question.options.map(plainText), right: rightAnswer(question), note: plainText(question.note)
  };
}
const sameQuestion = (a, b) => ["unitId", "levelIndex", "style", "type", "prompt", "term", "right"].every((key) => a[key] === b[key]);
function logged(list, copy = questionCopy()) { return questionLog.find((entry) => entry.list === list && sameQuestion(entry, copy)); }
function addToLog(list, copy) {
  const old = logged(list, copy);
  const entry = { fix: "", given: "", ...old, ...copy, list, id: old?.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, times: (old?.times || 0) + 1, when: new Date().toISOString(), version: APP_VERSION };
  questionLog = [entry, ...questionLog.filter((item) => item !== old)];
  saveLog();
  return entry;
}
function logMissed() {
  readLog();
  const given = givenAnswer(lesson[questionIndex]);
  addToLog("missed", { ...questionCopy(), given });
  const marked = logged("fix");
  if (marked) { marked.given = given; saveLog(); }
}

/* The button under each question */
// Nothing is reported until Submit is pressed. "draft" is the open box: the question it is about, and what is written so far.
const REMARK_LENGTH = 3000;
let draft = null;
const remarkBox = (text, attribute) => `<textarea ${attribute} rows="3" maxlength="${REMARK_LENGTH}" placeholder="Write it here">${escapeText(text)}</textarea>`;
function markRow() {
  if (!state.reportButton) return ""; // Turned off in the teacher settings.
  const entry = logged("fix");
  if (draft?.question === lesson[questionIndex]) {
    return `<div class="mark-row"><div class="log-form"><label class="log-fix"><span>What is wrong, or what should it say?</span>${remarkBox(draft.text, `id="log-draft"`)}</label>
      <div><button class="check-button" data-action="log-submit">Submit</button><button class="teacher-button" data-action="log-cancel">Cancel</button>${entry ? `<button class="teacher-button" data-action="log-unmark">Delete this report</button>` : ""}</div></div></div>`;
  }
  return entry
    ? `<div class="mark-row"><p class="mark-done" role="status"><b>✓ Reported. Thank you!</b><button class="teacher-button" data-action="log-mark">Change</button></p></div>`
    : `<div class="mark-row"><button class="mark-button" data-action="log-mark"><span aria-hidden="true">⚑</span> Something wrong with this question?</button></div>`;
}
function submitReport() {
  readLog();
  const old = logged("fix");
  const entry = addToLog("fix", { ...questionCopy(), ...(answered ? { given: givenAnswer(lesson[questionIndex]) } : {}) });
  entry.fix = draft.text.trim();
  if (old) entry.times = 1;
  draft = null;
  saveLog();
}
// Going on without pressing Submit keeps what was written.
function leaveQuestion() {
  if (activeCourse && draft && draft.question === lesson[questionIndex] && draft.text.trim()) { submitReport(); showToast("Your report was saved."); }
  draft = null;
}

/* The log page and its card in Settings */
function logCard() {
  readLog();
  const count = (list) => questionLog.filter((entry) => entry.list === list).length;
  return `<div class="simple-card settings-card"><div><strong>Question log</strong><span>${count("fix")} marked to fix · ${count("missed")} answered wrong${teacherLocked() ? ". Unlock the teacher settings to open it." : ""}</span></div><button class="teacher-button" data-action="log-open" ${teacherLocked() ? "disabled" : ""}>Open log</button></div>`;
}
const shownWhen = (entry) => new Date(entry.when).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
function logEntry(entry) {
  const line = (label, text, kind = "") => (text ? `<div class="${kind}"><dt>${label}</dt><dd dir="${/[a-z]/i.test(text) ? "ltr" : "auto"}">${escapeText(text)}</dd></div>` : "");
  const others = entry.options.filter((option) => option !== entry.right && option !== entry.given);
  return `<li class="simple-card log-entry"><p class="log-where">${escapeText([entry.unit, entry.level, entry.type].filter(Boolean).join(" · "))}</p>
    <h2>${escapeText(entry.prompt)}</h2>${entry.term ? `<p class="log-term" dir="auto">${escapeText(entry.term)}</p>` : ""}
    <dl>${line("Right answer", entry.right, "log-right")}${line("Their answer", entry.given, entry.given === entry.right ? "" : "log-wrong")}${line("Other choices", others.join(" · "))}${line("Note", entry.note)}</dl>
    ${entry.list === "fix" ? `<label class="log-fix"><span>What is wrong, or what should it say? <em>Saves as you type</em></span>${remarkBox(entry.fix, `data-log-note="${entry.id}"`)}</label>` : ""}
    <div class="log-foot"><span>${shownWhen(entry)}${entry.list === "missed" && entry.times > 1 ? ` · ${entry.times} times` : ""} · ${escapeText(entry.style)} · version ${entry.version}</span>${entry.list === "missed" && !logged("fix", entry) ? `<button class="teacher-button" data-action="log-move" data-entry="${entry.id}">⚑ Mark to fix</button>` : ""}<button class="teacher-button" data-action="log-remove" data-entry="${entry.id}">Remove</button></div></li>`;
}
function renderLog() {
  readLog();
  document.getElementById("app-view").className = "view-wrap log-view";
  const entries = questionLog.filter((entry) => entry.list === logList);
  return `<div class="grid-top"><div><p class="eyebrow">FOR THE TEACHER</p><h1>Question log</h1><p>Look over the questions, write what to change, then copy or download the list for whoever edits Leshoni. The log stays on this device.</p></div><button class="check-button quiet" data-view="settings">Back to settings</button></div>
    <div class="log-tools"><div role="group" aria-label="Choose a list">${Object.entries(logLists).map(([id, { name }]) => `<button class="teacher-button" data-action="log-list" data-list="${id}" aria-pressed="${id === logList}">${name} (${questionLog.filter((entry) => entry.list === id).length})</button>`).join("")}</div>
    ${entries.length ? `<div><button class="teacher-button" data-action="log-copy">Copy list</button><button class="teacher-button" data-action="log-download">Download</button><button class="teacher-button ${clearAsked ? "log-sure" : ""}" data-action="log-clear">${clearAsked ? "Tap again to clear" : "Clear list"}</button></div>` : ""}</div>
    ${entries.length ? `<ol class="log-entries">${entries.map(logEntry).join("")}</ol>` : `<div class="simple-card"><p class="log-empty">${logLists[logList].empty}</p></div>`}`;
}
function logText() {
  const entries = questionLog.filter((entry) => entry.list === logList);
  const line = (label, text) => (text ? `\n   ${label}: ${text}` : "");
  return `Leshoni question log: ${logLists[logList].name} (${entries.length})\nApp version ${APP_VERSION} · made ${new Date().toLocaleString("en-US")}\nIn a question, ___ is a blank and [ ] is an underlined letter.\n\n${entries.map((entry, i) => `${i + 1}. ${[entry.unit, entry.level, entry.type].filter(Boolean).join(" · ")}${line("Question", entry.prompt)}${line("Shown", entry.term)}${line("Choices", entry.options.join(" | "))}${line("Right answer in the app", entry.right)}${line("Their answer", entry.given)}${line("Note in the app", entry.note)}${line("WHAT TO CHANGE", entry.list === "fix" ? entry.fix.trim() || "(not written)" : "")}${line("Seen", `version ${entry.version}, ${entry.style} style, ${shownWhen(entry)}${entry.list === "missed" ? `, missed ${entry.times === 1 ? "once" : `${entry.times} times`}` : ""} [unit ${entry.unitId}${entry.levelIndex === null ? "" : `, level index ${entry.levelIndex}`}]`)}`).join("\n\n")}\n`;
}
async function copyLog() {
  const text = logText();
  try { await navigator.clipboard.writeText(text); }
  catch {
    const box = document.createElement("textarea");
    box.value = text;
    document.body.append(box);
    box.select();
    const copied = document.execCommand("copy");
    box.remove();
    if (!copied) { showToast("Copying did not work here. Use Download."); return; }
  }
  showToast("Copied. Paste it into a chat or a message.");
}
function downloadLog() {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\ufeff", logText()], { type: "text/plain;charset=utf-8" }));
  link.download = `leshoni-questions-${logList === "fix" ? "to-fix" : "answered-wrong"}-${localDate()}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
function handleLogClick(target) {
  const { action, list, entry: id } = target.dataset;
  if (!action?.startsWith("log-")) return false;
  readLog();
  if (["log-mark", "log-submit", "log-cancel", "log-unmark"].includes(action)) {
    const entry = logged("fix");
    if (action === "log-mark") draft = { question: lesson[questionIndex], text: entry?.fix || "" };
    else if (action === "log-submit") submitReport();
    else {
      if (action === "log-unmark") { questionLog = questionLog.filter((item) => item !== entry); saveLog(); }
      draft = null;
    }
    render();
    document.querySelector("#log-draft, [data-action=log-mark]").focus({ preventScroll: action !== "log-mark" });
    return true;
  }
  if (teacherLocked()) return true;
  const wasAsked = clearAsked;
  clearAsked = false;
  if (action === "log-copy") copyLog();
  else if (action === "log-download") downloadLog();
  else if (action === "log-open") { setActiveView("log"); window.scrollTo(0, 0); return true; }
  else if (action === "log-list") logList = list;
  else if (action === "log-remove") { questionLog = questionLog.filter((item) => item.id !== id); saveLog(); }
  else if (action === "log-move") {
    const { times, id: old, ...copy } = questionLog.find((item) => item.id === id);
    const { when, version } = copy;
    Object.assign(addToLog("fix", copy), { when, version }); // Keep when it was really seen.
    saveLog();
    showToast("Added to “Marked to fix.”");
  } else if (action === "log-clear") {
    if (wasAsked) { questionLog = questionLog.filter((item) => item.list !== logList); saveLog(); }
    else clearAsked = true;
  }
  render();
  document.querySelector(`[data-action="${action}"]${list ? `[data-list="${list}"]` : ""}`)?.focus({ preventScroll: true });
  return true;
}
document.addEventListener("input", (event) => {
  if (event.target.id === "log-draft" && draft) { draft.text = event.target.value; return; }
  if (!event.target.dataset?.logNote) return;
  readLog();
  const entry = questionLog.find((item) => item.id === event.target.dataset.logNote);
  if (entry) { entry.fix = event.target.value; saveLog(); }
});
