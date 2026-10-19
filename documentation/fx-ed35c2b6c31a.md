# Keyframes: rest L

ID: fx-ed35c2b6c31a

## Visual preview
[Open the original live scene](/p/a-small-idea-main/). Trigger: CSS animation applied by the listed source selector(s). Target: .bf.is-resting .bf__w--l. Status: target absent in tested states.

## Description
Original CSS keyframe sequence restL. Preserve its transform/opacity stops and all source timing variants.

Record type: keyframe animation. Category: Visual treatments / Visual techniques.

## Original source and attribution
[a-small-idea-main/invitation.html:228](../source-references/a-small-idea-main/invitation.html) (through line 228). Original project metadata and licensing files are retained in source-references/a-small-idea-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/a-small-idea-main/ on the library server. To reuse the exact scene in another site, copy public/projects/a-small-idea-main, source-references/a-small-idea-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform: rotateY(8deg)
2. transform: rotateY(62deg)
3. transform: rotateY(14deg)
4. Exact keyframe stops: 0%, 55%, 100% { transform: rotateY(8deg); } 72% { transform: rotateY(62deg); } 86% { transform: rotateY(14deg); }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-ed35c2b6c31a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-ed35c2b6c31a/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
@keyframes restL { 0%, 55%, 100% { transform: rotateY(8deg); } 72% { transform: rotateY(62deg); } 86% { transform: rotateY(14deg); } }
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
[Use the reproduction skill](../skills/fx-ed35c2b6c31a/SKILL.md).
