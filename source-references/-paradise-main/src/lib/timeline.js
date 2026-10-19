/**
 * Pure timeline math. No DOM, no React — easy to reason about and test.
 */

export const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
/** Cinematic ease: slow in, long gentle tail. */
export const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Frame-rate independent exponential smoothing factor.
 * `k` is "how many e-foldings per second". Same feel on 60Hz and 120Hz.
 */
export const damp = (k, dt) => 1 - Math.exp(-k * dt);

/** Piecewise-linear lookup through [[x, y], ...] keyframes (x ascending). */
export function piecewise(keys, x) {
  if (x <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [x1, y1] = keys[i];
    if (x <= x1) {
      const [x0, y0] = keys[i - 1];
      return lerp(y0, y1, (x - x0) / (x1 - x0 || 1));
    }
  }
  return keys[keys.length - 1][1];
}

/**
 * Cue visibility for a window [inStart, inEnd, outStart, outEnd].
 * Returns { v, dir }:
 *   v   — 0…1 visibility (eased)
 *   dir — -1 while entering, +1 while leaving. Lets a cue arrive from one
 *         side and depart to the other, so reversing the scroll literally
 *         plays the typography backwards.
 */
export function cue(p, [a, b, c, d]) {
  if (p <= a || p >= d) return { v: 0, dir: p <= a ? -1 : 1 };
  if (p < b) return { v: easeInOutCubic((p - a) / (b - a)), dir: -1 };
  if (p <= c) return { v: 1, dir: 0 };
  return { v: easeInOutCubic(1 - (p - c) / (d - c)), dir: 1 };
}

/** Combined visibility of several windows (max). */
export function windows(p, list) {
  let v = 0;
  for (const w of list) v = Math.max(v, cue(p, w).v);
  return v;
}

/** Which shot is on screen at video time `t`. */
export function shotAt(shots, t) {
  let i = 0;
  while (i + 1 < shots.length && t >= shots[i + 1].t) i++;
  return i;
}

/**
 * Light-leak intensity: a soft spike around every cut, so each edit
 * "flashes" a little warm light as you scrub through it (forwards or back).
 */
export function cutFlash(shots, t, width = 0.14) {
  let v = 0;
  for (let i = 1; i < shots.length; i++) {
    const d = (t - shots[i].t) / width;
    v = Math.max(v, Math.exp(-d * d));
  }
  return v;
}

/** SMPTE-style timecode HH:MM:SS:FF at a given fps. */
export function timecode(t, fps = 24) {
  const total = Math.max(0, Math.floor(t * fps));
  const ff = total % fps;
  const s = Math.floor(total / fps);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(ff)}`;
}
