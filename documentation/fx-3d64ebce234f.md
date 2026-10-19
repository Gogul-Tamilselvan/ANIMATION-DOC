# Click botanical and droplet scatter

ID: fx-3d64ebce234f

## Visual preview
[Open the original live scene](/p/thenga-main/). Trigger: Load / scroll / pointer / click. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
14 sparks with randomized polar distances/spin use3-keyframe WAAPI burst and gravity fall over1500–2200ms; remove onfinish.

Record type: motion / transition. Category: Canvas & particles / Particles.

## Original source and attribution
[thenga-main/app/flora.tsx:121](../source-references/thenga-main/app/flora.tsx) (through line 181). Original project metadata and licensing files are retained in source-references/thenga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/thenga-main/ on the library server. To reuse the exact scene in another site, copy public/projects/thenga-main, source-references/thenga-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@base-ui/react": "^1.7.0",
  "@hookform/resolvers": "^5.7.1",
  "@shadcn/react": "^0.3.0",
  "class-variance-authority": "0.7.1",
  "clsx": "2.1.1",
  "cmdk": "^1.1.1",
  "date-fns": "^4.4.0",
  "drizzle-orm": "0.45.2",
  "embla-carousel-react": "^8.6.0",
  "gsap": "^3.15.0",
  "input-otp": "^1.4.2",
  "lucide-react": "^1.31.0",
  "next": "16.3.4",
  "next-themes": "^0.4.6",
  "radix-ui": "^1.6.7",
  "react": "19.2.6",
  "react-day-picker": "^10.0.1",
  "react-dom": "19.2.6",
  "react-hook-form": "^7.85.0",
  "react-resizable-panels": "^4.12.2",
  "recharts": "^3.8.0",
  "sonner": "^2.0.8",
  "tailwind-merge": "3.6.0",
  "three": "^0.186.1",
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. 14 sparks with randomized polar distances/spin use3-keyframe WAAPI burst and gravity fall over1500–2200ms; remove onfinish.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/canvas-particles/fx-3d64ebce234f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-3d64ebce234f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
  const onDown = (e: PointerEvent) => {
   if (reduced || (e.target as HTMLElement).closest('button,a')) return;
   const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
   for (let k = 0; k < 14; k++) {
    const leaf = k < 9, el = document.createElement('span'); el.className = leaf ? 'flora-spark leaf' : 'flora-spark drop';
    if (leaf) el.style.setProperty('--hue', `${85 + (k * 13) % 40}`);
    front.current!.appendChild(el);
    const ang = (k / 14) * Math.PI * 2 + Math.random() * .5, dist = 70 + Math.random() * 150, spin = (Math.random() - .5) * 720;
    el.animate([
     { transform: `translate(${x}px,${y}px) rotate(0deg) scale(.3)`, opacity: 1 },
     { transform: `translate(${x + Math.cos(ang) * dist}px,${y + Math.sin(ang) * dist * .7}px) rotate(${spin * .6}deg) scale(1)`, opacity: 1, offset: .45 },
     { transform: `translate(${x + Math.cos(ang) * dist * 1.25}px,${y + Math.sin(ang) * dist + 160}px) rotate(${spin}deg) scale(.8)`, opacity: 0 },
    ], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => el.remove();
   }
  };
  stage.addEventListener('pointerdown', onDown);
  const render = () => {
   frame = requestAnimationFrame(render); const now = performance.now(), dt = Math.min(60, now - last); last = now;
   if (document.hidden || !inView) return;
   if (!sceneFound && ++ticks % 30 === 0) measure();
   if (!reduced && !document.documentElement.classList.contains('motion-paused')) time += dt * .001;
   mx += (tx - mx) * .06; my += (ty - my) * .06;
   const p = progress.current ?? 0;
   const toScene = smooth(.05, .12, p), cx = mix(hero[0], scene[0], toScene), cy = mix(hero[1], scene[1], toScene);
   const crack = smooth(.15, .27, p), closeUp = smooth(.45, .56, p), burst = crack * (1 - closeUp);
   const can = smooth(.55, .69, p) * (1 - smooth(.8, .9, p)), exit = smooth(.82, .93, p);
   const pop = smooth(.18, .3, p) * (1 - smooth(.47, .55, p)) + can, splash = smooth(.16, .23, p) * (1 - smooth(.25, .34, p));
   items.forEach((it, i) => {
    const el = nodes[i]; const s = it.size * B, ww = s * aspect(it);
    let ang = it.a + p * 140 * it.dir + Math.sin(time * .4 + it.phase) * 4, rx = it.r, ry = it.r, op = 1, scale = 1, rot = 0;
    if (it.kind === 'nut') {
     ang += time * 6 * it.dir; const rr = mix(it.r, it.r * .85, can); rx = rr * pop * mix(1, .9, can); ry = rr * pop * mix(1, 1.15, can);
     op = clamp(pop * 1.4) * (1 - exit); scale = .4 + .6 * clamp(pop); rot = it.tilt + time * 18 * it.dir + p * 360 * it.dir;
    } else if (it.kind === 'drop') {
     rx = ry = it.r * splash * 1.3; op = splash * 1.6; scale = .5 + splash;
    } else {
     // Leaves: hug the nut, fly out on the crack, then spiral back to frame the can.
     const out = 1 + burst * it.burst * (1 - can), drift = 1 + exit * 1.4;
     rx = it.r * out * mix(1, .78, can) * drift; ry = it.r * out * mix(1, 1.3, can) * drift;
     ang += burst * 50 * it.dir + can * 180 * it.dir;
     op = (it.depth > 0 ? mix(1, .5, burst) : 1) * (1 - exit);
     rot = ang + 90 + it.tilt + Math.sin(time * 1.1 + it.phase) * 5 + burst * 25 * it.dir;
     // After the logo intro, each leaf unfurls outward from behind the coconut in turn.
     const b = clamp(introState.bloom * 1.7 - i * .06);
     rx *= mix(.35, 1, b); ry *= mix(.35, 1, b); rot -= (1 - b) * 55 * it.dir; scale = backOut(b); op *= clamp(b * 3);
    }
    const par = it.depth * (it.kind === 'nut' ? 26 : 38), rad = ang * Math.PI / 180;
    const x = cx + Math.cos(rad) * rx * B + mx * par, y = cy + Math.sin(rad) * ry * B + my * par + (exit * -.25 * h * (it.depth > 0 ? 1.3 : 1));
    const bob = it.kind === 'nut' ? Math.sin(time * 1.3 + it.phase) * 6 : 0;
    el.style.width = `${ww}px`; el.style.height = `${s}px`;
    el.style.opacity = op.toFixed(3);
    el.style.transform = it.kind === 'nut' || it.kind === 'drop'
     ? `translate3d(${x - ww / 2}px,${y - s / 2 + bob}px,0) rotate(${rot}deg) scale(${scale})`
     : `translate3d(${x - ww / 2}px,${y - s}px,0) rotate(${rot}deg) scale(${scale})`;
   });
  };
  render();
  return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); stage.removeEventListener('pointerdown', onDown); };
 }, [progress]);
 const layer = (depth: number) => items.map((it, i) => (it.depth < 0) === (depth < 0) ? <span key={i} data-i={i} className={`flora-item ${it.kind}`}><Piece item={it} /></span> : null);
 return <>
```

## Customization
- `duration: 1500 + Math.random() * 700`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-3d64ebce234f/SKILL.md).
