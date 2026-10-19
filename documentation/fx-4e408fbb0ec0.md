# Finale Remotion promo scene

ID: fx-4e408fbb0ec0

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Remotion frame clock. Target: scene-level / no safe unique DOM selector. Status: blocked.

## Description
Frame-driven finale scene uses authored Remotion timing, interpolation, drape rendering and design layers; preserve frame-based transitions.

Record type: motion / transition. Category: Images & media / Video composition.

## Original source and attribution
[vara-studio-main/promo/src/scenes/Finale.tsx:1](../source-references/vara-studio-main/promo/src/scenes/Finale.tsx) (through line 61). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Remotion

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Frame-driven finale scene uses authored Remotion timing, interpolation, drape rendering and design layers; preserve frame-based transitions.

Source conditions: []
Related files: promo/src/Promo.tsx, promo/src/lib/timing.ts, promo/src/lib/fx.tsx

## Reusable implementation
[Context player](../animations/images-media/fx-4e408fbb0ec0/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-4e408fbb0ec0/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {INK, LOOKS, PAPER, SANS, SERIF, img} from '../lib/looks';
import {clamp, easeOut, enter, hash, KICKS, mix, pop, pulse, useGlobalFrame} from '../lib/timing';
import {Confetti, Cursor, Tape, rgbSplit} from '../lib/fx';
import {DenimDrape} from '../lib/Drape';

// 560–672: "Find your colour." The eight looks deal out in a fan on 8ths, then the cursor
// hovers each one and its colour floods the screen from the card.
const FAN = LOOKS.map((_, i) => {
	const d = i - 3.5;
	return {x: 960 + d * 214, y: 640 + d * d * 10, r: d * 3.6};
});
export const ColourMenu: React.FC = () => {
	const f = useGlobalFrame();
	const k = f < 616 ? -1 : Math.min(7, Math.floor((f - 616) / 7));
	const hoverStart = 616 + k * 7;
	const base = k <= 0 ? PAPER : LOOKS[k - 1].colour;
	const flood = k >= 0 ? LOOKS[k] : null;
	const ink = flood ? flood.ink : INK;
	const radius = 2400 * easeOut((f - hoverStart) / 8);
	return (
		<AbsoluteFill style={{background: base, overflow: 'hidden'}}>
			{flood && <AbsoluteFill style={{background: flood.colour, clipPath: `circle(${radius}px at ${FAN[k].x}px ${FAN[k].y - 60}px)`}} />}
			<div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', color: ink, lineHeight: 0.95}}>
				<div style={{fontFamily: SERIF, fontSize: 120, transform: `translateY(${(1 - enter(f, 560, 10)) * 60}px)`, opacity: enter(f, 560, 6)}}>
					Find your <span style={{fontStyle: 'italic', fontSize: 150, textShadow: rgbSplit(10 * pulse(f, [560, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 616 + i * 7)], 7))}}>colour.</span>
				</div>
			</div>
			{LOOKS.map((look, i) => {
				const p = pop(f, 560 + i * 7, 16), hovered = i === k;
				const lift = hovered ? easeOut((f - hoverStart) / 5) : 0;
				const {x, y, r} = FAN[i];
				return (
					<div
						key={look.image}
						style={{
							position: 'absolute', left: x - 95, top: y - 142, width: 190, zIndex: hovered ? 10 : i,
							transform: `translateY(${(1 - p) * 360 - lift * 60}px) rotate(${r * (1 - lift) + (1 - p) * 24}deg) scale(${(0.4 + 0.6 * p) * (1 + lift * 0.18)})`,
							opacity: clamp(p * 4),
						}}
					>
						<Img src={img(look.image)} style={{width: 190, height: 285, objectFit: 'cover', objectPosition: look.focus, boxShadow: hovered ? '0 40px 70px rgba(0,0,0,.4)' : '0 16px 30px rgba(0,0,0,.18)', outline: hovered ? '4px solid #fff' : 'none'}} />
						<div style={{marginTop: 14, color: ink, textAlign: 'center'}}>
							<div style={{fontFamily: SERIF, fontSize: 25}}>{look.name}</div>
							<div style={{fontFamily: SANS, fontSize: 13, letterSpacing: '0.16em', marginTop: 4}}>{look.price}</div>
						</div>
					</div>
				);
			})}
			<Cursor
				keys={[
					{f: 606, x: 1800, y: 1000},
					...FAN.map((p, i) => ({f: 614 + i * 7, x: p.x + 20, y: p.y - 60, label: 'VIEW'})),
					{f: 672, x: FAN[7].x + 20, y: FAN[7].y - 60, label: 'VIEW'},
				]}
				clicks={LOOKS.map((_, i) => 616 + i * 7)}
			/>
		</AbsoluteFill>
	);
};
```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



Blockers: The original promo/public directory is intentionally absent (promo/README.md): product photographs, Editorial/Interface font files, noise.png and soundtrack.wav are not committed. The website dist/assets directory is absent too.; Primary website route does not render this Remotion scene. A dedicated @remotion/player route with900-frame composition or correct SceneStart context is required; exact source exports/ranges are mapped in research/alternate-previews.json.

## AI reproduction
[Use the reproduction skill](../skills/fx-4e408fbb0ec0/SKILL.md).
