// Moves Ayil from one drawing to the next. The old drawing melts into the new one, so he glides between poses instead of jumping.
// Each list is [seconds from the start, number of the drawing]. The swaying and bouncing is in the CSS files.
const POSE_LISTS = {
  laugh: { frames: 30, length: 2.9, steps: Array.from({ length: 30 }, (_, i) => [i * .092 + (i > 26 ? .1 : 0), i]), melt: 60 },
  rest: { frames: 30, length: 9, steps: [[0, 0], [5.5, 28], [5.62, 27], [5.74, 26], [7.4, 27], [7.52, 28], [7.64, 0]], melt: 90 },
  wait: { frames: 7, length: 7, steps: [[0, 0], [4.8, 1], [5.2, 5], [5.7, 1], [6.1, 0]] },
  cheer: { frames: 7, length: 2.4, steps: [[0, 1], [.34, 2], [.58, 1], [.8, 2], [1.06, 1], [1.28, 3], [1.54, 4], [2.02, 5]] },
  grin: { frames: 7, length: 3.6, steps: [[0, 5], [.9, 1], [1.6, 2], [2.2, 1], [2.7, 5]] },
  explore: { frames: 6, length: 12, steps: [[0, 3], [4.1, 2], [7.2, 4], [9.8, 3]] },
  walk: { frames: 6, length: 2, steps: [[0, 1], [.25, 0], [.5, 1], [.75, 0], [1, 1], [1.25, 0], [1.5, 1], [1.75, 0]], melt: 90 },
  party: { frames: 6, length: 2.4, steps: [[0, 5], [1.8, 0]] },
  juggle: { frames: 30, length: 1.8, steps: [[0, 12], [.45, 11], [.9, 12], [1.35, 4]], melt: 110 },
  giggle: { frames: 30, length: 3.2, steps: [[0, 13], [.18, 5], [1, 14], [1.2, 6], [2.05, 15], [2.25, 4], [3.05, 13]], melt: 90 },
  ride: { frames: 6, length: 6, steps: [[0, 5], [2.4, 3], [4.2, 4]] },
  dance: { frames: 6, length: 2.4, steps: [[0, 1], [.6, 0], [1.2, 1], [1.8, 5]], melt: 110 },
  search: { frames: 6, length: 6, steps: [[0, 4], [3, 2]] }
};
function calmMotion() { return matchMedia("(prefers-reduced-motion: reduce)").matches; }
function showPose(ayil, pose, frames, melt) {
  if (ayil.pose === pose) return;
  const before = getComputedStyle(ayil).backgroundPositionX;
  ayil.pose = pose;
  ayil.style.backgroundPositionX = `${pose / (frames - 1) * 100}%`;
  if (before === getComputedStyle(ayil).backgroundPositionX) return;
  const ghost = document.createElement("i");
  ghost.className = "pose-ghost";
  ghost.style.backgroundPositionX = before;
  ayil.append(ghost);
  ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: melt, easing: "ease-in-out", fill: "forwards" }).onfinish = () => ghost.remove();
}
// Plays the lists one after another. The last one repeats when `repeat` is on.
function playPoses(ayil, names, repeat, finished) {
  clearTimeout(ayil.poseTimer);
  const { frames, length, steps, melt = 150 } = POSE_LISTS[names[0]];
  const began = performance.now();
  const next = (i) => {
    if (!ayil.isConnected) return;
    if (i < steps.length) showPose(ayil, steps[i][1], frames, melt);
    const at = i + 1 < steps.length ? steps[i + 1][0] : length;
    ayil.poseTimer = setTimeout(() => {
      if (i + 1 < steps.length) next(i + 1);
      else if (names.length > 1) playPoses(ayil, names.slice(1), repeat, finished);
      else if (repeat) playPoses(ayil, names, repeat, finished);
      else if (finished) finished();
    }, Math.max(0, at * 1000 - (performance.now() - began)));
  };
  next(0);
}
// Called whenever a page has been drawn.
function startPoses() {
  if (calmMotion()) return;
  document.querySelectorAll(".ayil-path-buddy .ayil-figure:not(.film)").forEach((ayil) => playPoses(ayil, ["rest"], true));
  document.querySelectorAll(".silly [data-poses]").forEach((ayil) => playPoses(ayil, [ayil.dataset.poses], true));
  document.querySelectorAll(".ayil-head.cheering").forEach((ayil) => playPoses(ayil, ["cheer", "grin"], true));
  document.querySelectorAll(".ayil-tip .ayil-head:not(.cheering, .worried)").forEach((ayil) => playPoses(ayil, ["wait"], true));
  document.querySelectorAll("#app-view .explorer").forEach((ayil) => playPoses(ayil, ayil.matches(".walk") ? ["walk", "explore"] : ayil.matches(".party") ? ["party"] : ayil.matches(".searching") ? ["search"] : ["explore"], true));
}
// The big Ayil is a real film, cut out of the Leshoni laughing video: ayil-laugh.webm, with ayil-still.webp for when he stands.
// Apple's browsers cannot show see-through video of this kind, so there he uses the thirty drawings instead.
const filmWorks = (() => {
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && (navigator.maxTouchPoints > 1 || !/Chrome|Firefox|Edg/.test(navigator.userAgent)));
  return !apple && document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== "";
})();
function playFilm(ayil) {
  const film = ayil.querySelector("video");
  const done = () => { ayil.classList.remove("showing"); setTimeout(() => ayil.classList.remove("laughing"), 260); };
  film.currentTime = 0;
  film.volume = .7;
  film.muted = !state.laughSound;
  film.onplaying = () => ayil.classList.add("showing");
  film.onended = done;
  // Before the first click on the page, browsers allow the film only without sound.
  film.play().catch(() => { film.muted = true; return film.play(); }).catch(done);
}
// Hovering over or tapping the standing Ayil makes him laugh once, all the way through.
function laugh(ayil) {
  if (calmMotion() || ayil.classList.contains("laughing")) return;
  ayil.classList.add("laughing");
  if (ayil.matches(".film")) { playFilm(ayil); return; }
  playLaugh();
  playPoses(ayil, ["laugh"], false, () => {
    ayil.classList.remove("laughing");
    if (ayil.closest(".ayil-path-buddy")) playPoses(ayil, ["rest"], true);
  });
}
