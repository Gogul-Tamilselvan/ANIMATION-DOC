# FadeIn authored instance at AboutSection.tsx:31

ID: fx-ac2a0d94ac3e

## Visual preview
[Open the original live scene](/p/Portfolio2-main/). Trigger: Shared component trigger. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Authored placement/timing variant of FadeIn. Preserve the supplied values when reproducing this instance.

Record type: static visual technique. Category: Layouts & cards / Cards, grids, and layout transitions.

## Original source and attribution
[Portfolio2-main/src/sections/AboutSection.tsx:31](../source-references/Portfolio2-main/src/sections/AboutSection.tsx) (through line 37). Original project metadata and licensing files are retained in source-references/Portfolio2-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Portfolio2-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Portfolio2-main, source-references/Portfolio2-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.38.0",
  "lucide-react": "^0.344.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

## Animation breakdown
1. delay={0.25}
2. duration={0.9}

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/layouts-cards/fx-ac2a0d94ac3e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/layouts-cards/fx-ac2a0d94ac3e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none select-none"
      >
```

## Customization
- `delay={0.25`
- `duration={0.9`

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
[Use the reproduction skill](../skills/fx-ac2a0d94ac3e/SKILL.md).
