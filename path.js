// Draws the winding path as a trail of green rocks: big boulders, middling ones and clusters of small stones.
// Every bend looks different, but stays the same each time the page is drawn.
function pathRandom(seed) {
  let n = seed * 2654435761 >>> 0;
  return () => { n = n + 0x6D2B79F5 >>> 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
// w and h are the size of the bend; size is 1 on wide screens and less on narrow ones.
function brokenBend(w, h, seed, size) {
  const random = pathRandom(seed);
  const between = (a, b) => a + (b - a) * random();
  const curve = [[w - 16, 0], [w - 16, h * .78], [16, h * .22], [16, h]];
  const spine = [];
  let long = 0;
  for (let i = 0; i <= 240; i += 1) {
    const t = i / 240;
    const u = 1 - t;
    const at = (k) => u ** 3 * curve[0][k] + 3 * u * u * t * curve[1][k] + 3 * u * t * t * curve[2][k] + t ** 3 * curve[3][k];
    const slope = (k) => 3 * u * u * (curve[1][k] - curve[0][k]) + 6 * u * t * (curve[2][k] - curve[1][k]) + 3 * t * t * (curve[3][k] - curve[2][k]);
    const x = at(0), y = at(1), turn = Math.hypot(slope(0), slope(1));
    if (i) long += Math.hypot(x - spine[i - 1].x, y - spine[i - 1].y);
    spine.push({ x, y, nx: -slope(1) / turn, ny: slope(0) / turn, s: long });
  }
  // The spot and direction at a distance along the curve.
  const spot = (s) => {
    const at = Math.max(0, Math.min(long, s));
    const i = Math.max(1, spine.findIndex((p) => p.s >= at));
    const a = spine[i - 1], b = spine[i], t = (at - a.s) / (b.s - a.s || 1);
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, nx: a.nx, ny: a.ny };
  };
  const rocks = [];
  // One lumpy rock: a few corners at uneven distances from its middle, a little longer along the path than across it.
  const rock = (s, across, along, wide) => {
    const p = spot(s), corners = 6 + Math.floor(random() * 4), turned = between(0, 6.28);
    rocks.push(Array.from({ length: corners }, (_, i) => {
      const angle = turned + (i + between(-.28, .28)) / corners * Math.PI * 2, reach = between(.8, 1.18);
      const u = Math.cos(angle) * along * reach, v = Math.sin(angle) * wide * reach;
      return [p.x + p.ny * u + p.nx * (across + v), p.y - p.nx * u + p.ny * (across + v)];
    }));
  };
  // Big boulders, middling rocks and clusters of small stones follow one another in no set order.
  let done = 0, last = "";
  while (done < long) {
    let kind = random() < .34 ? "boulder" : random() < .55 ? "rock" : "stones";
    if (kind === last && kind !== "rock") kind = "rock";
    last = kind;
    if (kind === "stones") {
      const r = size * between(6.5, 10), side = random() < .5 ? -1 : 1;
      rock(done + r, side * r * .9, r, r * between(.85, 1.05));
      rock(done + r * between(1.1, 1.9), -side * r * between(.8, 1.2), r * between(.6, .9), r * between(.55, .8));
      done += r * 2.5 + size * 2;
    } else {
      const r = size * (kind === "boulder" ? between(23, 31) : between(13, 18));
      rock(done + r, size * between(-3.5, 3.5), r, r * between(.7, .92));
      done += r * 2 + size * between(1, 3.5);
    }
  }
  const line = (points) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
  // Shades from the side facing the light (top left) to the side facing away.
  const shades = ["#62c67d", "#48b064", "#319a4e", "#25893f", "#1b7533", "#135f29"];
  let shadow = "", base = "", faces = "";
  for (const outline of rocks) {
    const n = outline.length;
    const cx = outline.reduce((sum, p) => sum + p[0], 0) / n, cy = outline.reduce((sum, p) => sum + p[1], 0) / n;
    const turn = Math.sign(outline.reduce((sum, p, i) => sum + p[0] * outline[(i + 1) % n][1] - outline[(i + 1) % n][0] * p[1], 0));
    const crown = outline.map(([x, y]) => { const keep = between(.42, .66); return [cx + (x - cx) * keep - 1.2 * size, cy + (y - cy) * keep - 2 * size]; });
    const shape = line(outline);
    shadow += `<path d="${shape}"/>`;
    base += `<path d="${shape}"/>`;
    faces += `<path d="${shape}" fill="#25893f" stroke="#1b7533" stroke-width="${1.6 * size}"/>`;
    outline.forEach((p, i) => {
      const q = outline[(i + 1) % n], length = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const lit = turn * ((q[1] - p[1]) * -.6 - (q[0] - p[0]) * -.8) / length;
      const shade = shades[Math.max(0, Math.min(5, Math.round((1 - lit) * 2.5)))];
      faces += `<path d="${line([p, q, crown[(i + 1) % n], crown[i]])}" fill="${shade}" stroke="${shade}" stroke-width=".6"/>`;
    });
    const top = ["#319a4e", "#3aa657", "#2b9348"][Math.floor(random() * 3)];
    faces += `<path d="${line(crown)}" fill="${top}" stroke="${top}" stroke-width=".8"/>`;
    for (let i = 0; i < 3; i += 1) {
      const [x, y] = crown[Math.floor(random() * n)], near = between(.25, .7);
      faces += `<circle cx="${(x + (cx - x) * near).toFixed(1)}" cy="${(y + (cy - y) * near).toFixed(1)}" r="${(between(.7, 1.8) * size).toFixed(1)}" fill="${i ? "#1b7533" : "#62c67d"}" opacity=".7"/>`;
    }
  }
  return `<g stroke-linejoin="round"><g transform="translate(0 ${7 * size})" fill="#0c3d1b" opacity=".16">${shadow}</g><g transform="translate(0 ${4.5 * size})" fill="#0f5223" stroke="#0f5223" stroke-width="${1.6 * size}">${base}</g>${faces}</g>`;
}
function drawPath() {
  document.querySelectorAll(".path-map").forEach((map, m) => {
    const stops = [...map.querySelectorAll(":scope > .path-stop")];
    map.querySelectorAll(".path-bend").forEach((bend) => bend.remove());
    const row = (stop) => { const button = stop.querySelector(".path-node").getBoundingClientRect(); return { x: button.left + button.width / 2, y: stop.getBoundingClientRect().top + stop.offsetHeight / 2 }; };
    const spots = stops.map(row);
    const size = Math.max(.78, Math.min(1, map.offsetWidth / 520));
    spots.slice(1).forEach((spot, i) => {
      const w = Math.round(Math.abs(spot.x - spots[i].x)) + 32, h = Math.round(spot.y - spots[i].y);
      const bend = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      bend.setAttribute("class", "path-bend");
      bend.setAttribute("viewBox", `0 0 ${w} ${h}`);
      bend.setAttribute("width", w);
      bend.setAttribute("height", h);
      bend.setAttribute("aria-hidden", "true");
      // The first of each pair runs from right to left, the next one back again.
      bend.innerHTML = spot.x < spots[i].x ? brokenBend(w, h, i + 5 + (map.closest(".levels-view") ? 40 : 0), size) : `<g transform="translate(${w} 0) scale(-1 1)">${brokenBend(w, h, i + 5 + (map.closest(".levels-view") ? 40 : 0), size)}</g>`;
      stops[i].append(bend);
    });
  });
}
let pathWidth = 0;
window.addEventListener("resize", () => {
  if (window.innerWidth === pathWidth) return;
  pathWidth = window.innerWidth;
  drawPath();
});
