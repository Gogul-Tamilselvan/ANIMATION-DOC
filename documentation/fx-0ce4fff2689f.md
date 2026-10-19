# .rail label visual treatment

ID: fx-0ce4fff2689f

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Mount, timeline, or component state. Target: .rail__label. Status: target found · motion unverified.

## Description
Visual treatment for .rail__label. writing-mode:vertical-rl; transform:rotate(180deg); position:relative; left:calc(1.2 * var(--u)); /* vertical text sits off-axis inside its box */ height:calc(201 * var(--u)); font-weight:250; font-size:calc(14.84 * var(--u)); letter-spacing:.120em; text-transform:uppercase; white-space:nowrap;

Record type: static visual technique. Category: Typography / Text and typography animations.

## Original source and attribution
[GIRL-main/hero.css:301](../source-references/GIRL-main/hero.css) (through line 313). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform:rotate(180deg);
2. text-transform:uppercase;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-0ce4fff2689f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-0ce4fff2689f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css

.rail__label{
  writing-mode:vertical-rl;
  transform:rotate(180deg);
  position:relative;
  left:calc(1.2 * var(--u));   /* vertical text sits off-axis inside its box */
  height:calc(201 * var(--u));
  font-weight:250;
  font-size:calc(14.84 * var(--u));
  letter-spacing:.120em;
  text-transform:uppercase;
  white-space:nowrap;
}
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



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-0ce4fff2689f/SKILL.md).
