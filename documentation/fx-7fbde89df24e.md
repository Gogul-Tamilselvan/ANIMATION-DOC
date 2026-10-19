# Promo keyframed elastic cursor and click ripple

ID: fx-7fbde89df24e

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Original component state / clock / scroll / pointer as described. Target: scene-level / no safe unique DOM selector. Status: blocked.

## Description
Cursor interpolates keys with quadratic in/out; velocity stretches ring capped.5, click pulse shrinks35%, ripple expands and fades14frames.

Record type: motion / transition. Category: Images & media / Video composition.

## Original source and attribution
[vara-studio-main/promo/src/lib/fx.tsx:100](../source-references/vara-studio-main/promo/src/lib/fx.tsx) (through line 185). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Remotion

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Cursor interpolates keys with quadratic in/out; velocity stretches ring capped.5, click pulse shrinks35%, ripple expands and fades14frames.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-7fbde89df24e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-7fbde89df24e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export const Cursor: React.FC<{keys: CursorKey[]; clicks?: number[]; color?: string}> = ({keys, clicks = [], color = '#fff'}) => {
	const f = useGlobalFrame();
	if (f < keys[0].f || f > keys[keys.length - 1].f + 6) return null;
	let i = 0;
	while (i < keys.length - 1 && f > keys[i + 1].f) i++;
	const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
	const t = b.f === a.f ? 1 : clamp((f - a.f) / (b.f - a.f));
	const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
	const x = mix(a.x, b.x, e), y = mix(a.y, b.y, e);
	const vx = b.x - a.x, vy = b.y - a.y, moving = t > 0 && t < 1 ? 1 : 0;
	const stretch = 1 + moving * Math.min(0.5, Math.hypot(vx, vy) / Math.max(1, b.f - a.f) / 90);
	const angle = Math.atan2(vy, vx);
	const press = pulse(f, clicks, 8);
	const label = (t < 1 ? a.label : b.label) ?? '';
	const ripple = clicks.map((c) => f - c).find((d) => d >= 0 && d < 14);
	return (
		<div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none', zIndex: 50}}>
			<div
				style={{
					position: 'absolute', left: -44, top: -44, width: 88, height: 88, borderRadius: '50%', border: `2px solid ${color}`,
					transform: `rotate(${angle}rad) scale(${stretch * (1 - press * 0.35)}, ${(1 / stretch) * (1 - press * 0.35)})`,
					background: label ? 'rgba(12,12,13,.86)' : 'transparent',
				}}
			/>
			{label ? (
				<div style={{position: 'absolute', left: -44, top: -10, width: 88, textAlign: 'center', fontFamily: SANS, fontSize: 15, letterSpacing: '0.16em', color: '#fff'}}>{label}</div>
			) : (
				<div style={{position: 'absolute', left: -5, top: -5, width: 10, height: 10, borderRadius: '50%', background: color}} />
			)}
			{ripple !== undefined && (
				<div
					style={{
						position: 'absolute', left: -44, top: -44, width: 88, height: 88, borderRadius: '50%', border: `2px solid ${color}`,
						transform: `scale(${1 + ripple / 5})`, opacity: 1 - ripple / 14,
					}}
				/>
			)}
		</div>
	);
};

type Piece = {x: number; y: number; vx: number; vy: number; spin: number; size: number; kind: number; hue: number};
const SHAPES = ['heart', 'sequin', 'star', 'strip'] as const;

/** Party confetti: a burst from `origin` at `start`, falling under gravity. Fully frame-driven. */
export const Confetti: React.FC<{start: number; origin: [number, number]; count?: number; power?: number; seed?: number; rain?: boolean}> = ({
	start, origin, count = 120, power = 1, seed = 1, rain = false,
}) => {
	const f = useGlobalFrame();
	const t = (f - start) / 30;
	if (t < 0) return null;
	const pieces: Piece[] = Array.from({length: count}, (_, i) => {
		const r = (k: number) => hash(seed * 1000 + i * 13 + k);
		const angle = rain ? Math.PI / 2 : -Math.PI / 2 + (r(1) - 0.5) * Math.PI * 1.25;
		const speed = rain ? 80 + r(2) * 120 : (700 + r(2) * 1300) * power;
		return {
			x: rain ? r(3) * 1920 : origin[0], y: rain ? -40 - r(4) * 1200 : origin[1],
			vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
			spin: (r(5) - 0.5) * 14, size: 14 + r(6) * 20, kind: Math.floor(r(7) * 4), hue: r(8),
		};
	});
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{pieces.map((p, i) => {
				const drag = rain ? 1 : Math.exp(-t * 1.4);
				const x = p.x + (p.vx * (1 - drag)) / 1.4 + Math.sin(t * 3 + i) * 30 * Math.min(1, t);
				const y = p.y + (rain ? p.vy * t : (p.vy * (1 - drag)) / 1.4) + 520 * t * t * (rain ? 0.2 : 1);
				if (y > 1200 || x < -80 || x > 2000) return null;
				const flip = Math.cos(t * (4 + p.spin) + i);
				const shape = SHAPES[p.kind];
				const holo = `linear-gradient(${Math.round(p.hue * 360)}deg,#ffd1ec,#b9f3ff,#d9c8ff,#fff3c9,#f5b8ff)`;
				const style: React.CSSProperties = {
					position: 'absolute', left: x, top: y, width: p.size, height: shape === 'strip' ? p.size * 0.32 : p.size,
					transform: `translate(-50%,-50%) rotate(${p.spin * t * 40}deg) scaleY(${flip})`,
				};
				if (shape === 'heart')
					return (
						<svg key={i} viewBox="-10 -10 20 20" style={style}>
							<path d="M0 8C-11 0-6-9 0-4C6-9 11 0 0 8Z" fill={i % 3 ? '#e8173f' : '#ff6b8a'} />
						</svg>
					);
				if (shape === 'star')
					return (
						<svg key={i} viewBox="-10 -10 20 20" style={style}>
							<path d="M0-10L2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6Z" fill="#eef2f8" stroke="#8e9ab3" strokeWidth=".6" />
						</svg>
```

## Customization
- `count = 120`
- `speed = rain ? 80 + r(2) * 120 : (700 + r(2) * 1300) * power`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



Blockers: A dedicated Remotion Player preview must render this original export; the primary website route contains a different implementation. Exact props and visible frame ranges are in research/alternate-previews.json.; fx.tsx performs top-level @remotion/fonts loading of three missing original font files; restore compatible originals or explicitly mark fallback-font rendering.

## AI reproduction
[Use the reproduction skill](../skills/fx-7fbde89df24e/SKILL.md).
