# Dustdrift keyframe effect

ID: fx-9be163eae4b5

## Visual preview
[Open the original live scene](/p/radhimaa-main/). Trigger: CSS animation declaration / state class. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Source CSS keyframe animation dustDrift.

Record type: keyframe animation. Category: Transitions / Ambient and keyframe effects.

## Original source and attribution
[radhimaa-main/assets/css/memory.css:269](../source-references/radhimaa-main/assets/css/memory.css) (through line 272). Original project metadata and licensing files are retained in source-references/radhimaa-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/radhimaa-main/ on the library server. To reuse the exact scene in another site, copy public/projects/radhimaa-main, source-references/radhimaa-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. @keyframes dustDrift {
  from { transform: translate3d(0, 0, 0) scale(.86);          opacity: .18; }
  to   { transform: translate3d(var(--dx), var(--dy), 0) scale(1.1); opacity: 1; }
}
2. /* ---------- dust ----------
   Warm motes in the lamp light. Small, few, and never sparkling. */

.dust {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--w);
  height: var(--w);
  border-radius: 50%;
  background: radial-gradient(closest-side,
    rgba(255, 232, 178, .95), rgba(254, 209, 101, .34) 58%, transparent 100%);
  opacity: var(--op);
  filter: blur(var(--soft));
  will-change: transform, opacity;
  animation: dustDrift var(--dur) ease-in-out var(--delay) infinite alternate;
}

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-9be163eae4b5/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-9be163eae4b5/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
@keyframes dustDrift {
  from { transform: translate3d(0, 0, 0) scale(.86);          opacity: .18; }
  to   { transform: translate3d(var(--dx), var(--dy), 0) scale(1.1); opacity: 1; }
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
[Use the reproduction skill](../skills/fx-9be163eae4b5/SKILL.md).
