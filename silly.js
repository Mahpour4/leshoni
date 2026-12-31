// Ayil being silly beside the winding path. Each one stands in the open space across from a stop:
// on the right of an even stop, on the left of an odd one.
const PROP_INK = "#4a3423";
function pomegranate() { return `<svg class="pom" viewBox="0 0 30 34" aria-hidden="true"><path d="M10 9L8 1L13 5L15 0L17 5L22 1L20 9Z" fill="#b52a35" stroke="${PROP_INK}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="15" cy="20" r="12" fill="#d63c47" stroke="${PROP_INK}" stroke-width="2"/><path d="M8 17Q9 12 13 11" fill="none" stroke="#ff9aa0" stroke-width="2.6" stroke-linecap="round"/></svg>`; }
function trampoline() { return `<svg class="trampoline" viewBox="0 0 130 42" aria-hidden="true"><g stroke="${PROP_INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M24 14L16 38M106 14L114 38M50 18L47 40M80 18L83 40" stroke-width="5"/><ellipse cx="65" cy="12" rx="60" ry="10" fill="#1f6fb0"/><ellipse class="mat" cx="65" cy="11" rx="48" ry="6.500" fill="#2c3a44"/></g></svg>`; }
function carpet() { return `<svg class="carpet" viewBox="0 0 150 44" aria-hidden="true"><g stroke="${PROP_INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M12 14L3 11M12 20L2 20M13 26L4 30M138 14L147 9M138 20L148 18M137 26L147 28" stroke="#d9a02e" stroke-width="3"/><path d="M12 12Q42 0 75 12T138 12V28Q106 40 75 28T12 28Z" fill="#b8343f"/><path d="M20 16Q45 7 75 17T130 16M20 25Q45 16 75 25T130 25" fill="none" stroke="#f3c654" stroke-width="2.6"/></g><g fill="#f3c654"><circle cx="42" cy="15" r="2.6"/><circle cx="75" cy="21" r="2.6"/><circle cx="107" cy="26" r="2.6"/></g></svg>`; }
function sillyAyil(kind) {
  const plain = (pose, poses) => `<div class="ayil-figure" data-poses="${poses}" style="background-position-x:${pose / 29 * 100}%"></div>`;
  const dressed = (outfit, pose, poses) => `<div class="explorer" data-poses="${poses}" style="--outfit:url('ayil-${outfit}.webp');background-position-x:${pose / 5 * 100}%"></div>`;
  const scenes = {
    juggle: () => `<div class="juggling">${pomegranate()}${pomegranate()}${pomegranate()}</div>${plain(12, "juggle")}`,
    carpet: () => `<div class="flying">${dressed("avraham", 5, "ride")}${carpet()}</div>`,
    bounce: () => `<div class="jumper">${plain(5, "giggle")}</div>${trampoline()}`,
    dance: () => `<div class="notes"><b>♪</b><b>♫</b><b>♪</b></div><div class="dancer">${dressed("egypt", 1, "dance")}</div>`
  };
  return `<div class="silly ${kind}" aria-hidden="true">${scenes[kind]()}</div>`;
}
// Which stops have a silly Ayil, counting from 0. The second stop already has the big Ayil.
const sillyStops = { 2: "juggle", 3: "carpet", 5: "bounce", 6: "dance" };
function sillyAt(index, count) { return sillyStops[index] && index < count ? sillyAyil(sillyStops[index]) : ""; }
