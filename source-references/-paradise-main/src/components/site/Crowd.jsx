/**
 * Crowd — the silhouetted audience in front of the billboard: heads,
 * shoulders and raised hands, two rows for depth. Pure SVG built from a
 * fixed seed (identical on server and client, no image to download).
 */
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function person(x, base, scale, arms, r) {
  const head = 11 * scale;
  const sh = 26 * scale;
  const y = base - 64 * scale;
  let d = `M${x - sh},${base} C${x - sh},${y + 40 * scale} ${x - sh * 0.55},${y + 20 * scale} ${x},${y + 18 * scale}`;
  d += ` C${x + sh * 0.55},${y + 20 * scale} ${x + sh},${y + 40 * scale} ${x + sh},${base} Z`;
  d += ` M${x + head},${y} a${head},${head * 1.15} 0 1,1 ${-head * 2},0 a${head},${head * 1.15} 0 1,1 ${head * 2},0 Z`;
  for (let i = 0; i < arms; i++) {
    const side = i === 0 ? (r() < 0.5 ? -1 : 1) : -1 * (r() < 0.5 ? -1 : 1);
    const sx = x + side * sh * 0.7;
    const sy = y + 34 * scale;
    const hx = sx + side * r() * 26 * scale;
    const hy = sy - (60 + r() * 40) * scale;
    const w = 5.5 * scale;
    d += ` M${sx - w},${sy} L${hx - w * 0.7},${hy} L${hx + w * 0.7},${hy} L${sx + w},${sy} Z`;
    // hand, fingers spread
    d += ` M${hx},${hy + 4 * scale} a${7 * scale},${9 * scale} 0 1,1 0.1,0 Z`;
  }
  return d;
}

export default function Crowd({ className, seed = 7 }) {
  const r = rng(seed);
  const W = 1600;
  const H = 260;
  const back = [];
  const front = [];
  for (let x = 10; x < W; x += 34 + r() * 30) back.push(person(x, H, 0.85 + r() * 0.2, r() < 0.35 ? 1 + (r() < 0.3 ? 1 : 0) : 0, r));
  for (let x = 30; x < W; x += 58 + r() * 50) front.push(person(x, H + 10, 1.25 + r() * 0.35, r() < 0.3 ? 1 : 0, r));
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={back.join(" ")} fill="#140707" />
      <path d={front.join(" ")} fill="#050404" />
    </svg>
  );
}
