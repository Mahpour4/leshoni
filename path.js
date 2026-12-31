// Draws the winding path as one ribbon that has broken into pieces. The ribbon swells and narrows at random, and each break is a
// random wavy line shared by both sides, so the crest on one piece always faces the trough on the next.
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
  // Where the breaks fall: a mix of short, middling and long pieces.
  const breaks = [0];
  while (breaks.at(-1) < long) {
    const kind = random();
    breaks.push(breaks.at(-1) + size * (kind < .35 ? between(17, 25) : kind < .75 ? between(28, 42) : between(48, 66)));
  }
  breaks.pop();
  if (long - breaks.at(-1) < 16 * size) breaks.pop();
  breaks.push(long);
  // How fat the ribbon is at each break and at the middle of each piece, joined smoothly.
  const knots = breaks.flatMap((s, i) => i ? [[(s + breaks[i - 1]) / 2, size * (random() < .4 ? between(13.5, 17.5) : between(7.5, 12))], [s, size * between(8.5, 12.5)]] : [[s, size * 10.5]]);
  const fat = (s) => {
    const i = Math.max(1, knots.findIndex((knot) => knot[0] >= s));
    const [a, b] = [knots[i - 1], knots[i]];
    const t = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0])));
    return a[1] + (b[1] - a[1]) * t * t * (3 - 2 * t);
  };
  const point = (s, across) => {
    const at = Math.max(0, Math.min(long, s));
    let i = spine.findIndex((p) => p.s >= at);
    i = Math.max(1, i);
    const a = spine[i - 1], b = spine[i], t = (at - a.s) / (b.s - a.s || 1), reach = across * fat(at);
    return [a.x + (b.x - a.x) * t + a.nx * reach, a.y + (b.y - a.y) * t + a.ny * reach];
  };
  // One wavy break: how far forward or back it runs at each place across the ribbon.
  const waves = breaks.map((s, i) => {
    const room = Math.min(s - (breaks[i - 1] ?? s - 99), (breaks[i + 1] ?? s + 99) - s);
    const tall = Math.min(7 * size, room * .24) * between(.75, 1.1), bumps = between(1.1, 2.1), start = between(0, 6.28), lean = between(-.5, .5);
    return (across) => tall * (Math.sin(across * bumps * 1.9 + start) + across * lean);
  });
  const across = [-1, -.75, -.5, -.25, 0, .25, .5, .75, 1];
  const gap = 4.9 * size;
  const greens = [["#1f883d", "#125c27", "#46b364"], ["#23924a", "#145f2b", "#52bd70"], ["#1b7c36", "#0f5223", "#3fa95c"]];
  const line = (points) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
  let shadow = "", side = "", top = "", shine = "";
  for (let k = 1; k < breaks.length; k += 1) {
    const from = breaks[k - 1] + gap, to = breaks[k] - gap;
    const first = across.map((v) => point(from + waves[k - 1](v), v));
    const last = across.map((v) => point(to + waves[k](v), v));
    const edge = (v) => { const a = from + waves[k - 1](v), b = to + waves[k](v); return [.17, .33, .5, .67, .83].map((t) => point(a + (b - a) * t, v)); };
    const outline = [...first, ...edge(1), ...last.reverse(), ...edge(-1).reverse()];
    const cx = outline.reduce((sum, p) => sum + p[0], 0) / outline.length, cy = outline.reduce((sum, p) => sum + p[1], 0) / outline.length;
    const [face, dark, light] = greens[Math.floor(random() * greens.length)];
    const shape = line(outline);
    shadow += `<path d="${shape}"/>`;
    side += `<path d="${shape}" fill="${dark}" stroke="${dark}"/>`;
    top += `<path d="${shape}" fill="${face}" stroke="${face}"/>`;
    shine += `<path d="${line(outline.map(([x, y]) => [cx + (x - cx) * .62, cy + (y - cy) * .55 - 1.6 * size]))}" fill="${light}" stroke="${light}"/>`;
  }
  return `<g stroke-width="${3.4 * size}" stroke-linejoin="round"><g transform="translate(0 ${6.5 * size})" fill="#0c3d1b" stroke="#0c3d1b" opacity=".15">${shadow}</g><g transform="translate(0 ${4 * size})">${side}</g>${top}<g opacity=".6">${shine}</g></g>`;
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
