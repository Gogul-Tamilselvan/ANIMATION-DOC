/**
 * Lightning — procedural bolts shared by the chapters and the finale.
 *   makeBolt(x0, y0, x1, y1, rand) → { pts, branches }   jagged trunk + forks
 *   drawBolt(ctx, bolt, on, H)     fiery layered strokes (additive)
 */

const lerp = (a, b, t) => a + (b - a) * t;

export function makeBolt(x0, y0, x1, y1, rand) {
  const pts = [];
  const n = 22;
  let x = x0;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = lerp(y0, y1, t);
    x = lerp(x, lerp(x0, x1, t), 0.35) + rand(-1, 1) * (y1 - y0) * 0.035 * (1 - t * 0.6);
    pts.push([x, y]);
  }
  pts[n] = [x1, y1];
  const branches = [];
  const grow = (sx, sy, dir, len, scale) => {
    let bx = sx;
    let by = sy;
    const seg = [[bx, by]];
    for (let i = 0; i < len; i++) {
      bx += dir * rand(0.2, 1) * (y1 - y0) * 0.035 * scale;
      by += rand(0.5, 1) * (y1 - y0) * 0.03 * scale;
      seg.push([bx, by]);
      // Forks off the forks.
      if (scale > 0.6 && rand(0, 1) < 0.18) grow(bx, by, rand(0, 1) > 0.5 ? 1 : -1, Math.floor(rand(2, 5)), scale * 0.6);
    }
    branches.push(seg);
  };
  for (let b = 0; b < 7; b++) {
    const start = 2 + Math.floor(rand(0, n - 6));
    grow(pts[start][0], pts[start][1], rand(0, 1) > 0.5 ? 1 : -1, Math.floor(rand(4, 10)), 1);
  }
  return { pts, branches };
}

export function strokePath(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}

/** Draw a fiery bolt: wide orange glow → gold → white-hot core. `on` 0–1. */
export function drawBolt(ctx, bolt, on, H) {
  const u = H / 720; // thickness scales with the screen
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const [width, col] of [
    [40, `rgba(255,60,10,${0.14 * on})`],
    [20, `rgba(255,120,30,${0.3 * on})`],
    [9, `rgba(255,196,110,${0.65 * on})`],
    [3.2, `rgba(255,250,236,${on})`],
  ]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = width * u;
    strokePath(ctx, bolt.pts);
    ctx.lineWidth = width * u * 0.45;
    for (const br of bolt.branches) strokePath(ctx, br);
  }
  ctx.restore();
}

/** Lightning never hits once: on, off, on, off, on — then an afterimage. */
export function boltPulse(age, life) {
  const t = age / life;
  return age < 0.08 || (age > 0.11 && age < 0.2) || (age > 0.26 && age < 0.33) ? 1 : 0.4 * (1 - t);
}
