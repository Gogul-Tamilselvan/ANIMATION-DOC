# .title visual treatment

ID: fx-9a9eadec4cd3

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Mount, timeline, or component state. Target: .title. Status: target animation API observed.

## Description
Visual treatment for .title. --title-w: calc(1174.62 * var(--u)); /* image width (glyph span 1157u) */ position:absolute; left:50%; top:calc(404.5 * var(--u)); width:var(--title-w); transform:translateX(-50%) translate3d(var(--px-x,0px),var(--px-y,0px),0); z-index:2;

Record type: static visual technique. Category: Typography / Text and typography animations.

## Original source and attribution
[GIRL-main/hero.css:313](../source-references/GIRL-main/hero.css) (through line 329). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform:translateX(-50%) translate3d(var(--px-x,0px),var(--px-y,0px),0);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-9a9eadec4cd3/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-9a9eadec4cd3/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* ---------------------------------------------------------------------------
   FRAME 04 — THE TITLE
   The supplied TITTLE.jpg placed undistorted, matched to the reference title's
   horizontal span (glyphs 195 → 1351) with the glyph baseline at y 722.
   Adjust --title-w alone to re-scale the whole title.
   --------------------------------------------------------------------------*/
.title{
  --title-w: calc(1174.62 * var(--u));   /* image width (glyph span 1157u)   */
  position:absolute;
  left:50%;
  top:calc(404.5 * var(--u));
  width:var(--title-w);
  transform:translateX(-50%) translate3d(var(--px-x,0px),var(--px-y,0px),0);
  z-index:2;
}
```

## Customization
- `--title-w: calc(1174.62 * var(--u))`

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
[Use the reproduction skill](../skills/fx-9a9eadec4cd3/SKILL.md).
