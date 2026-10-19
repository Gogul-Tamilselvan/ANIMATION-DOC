# Unfoldmobile keyframe effect

ID: fx-4bd9b49a3e4c

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: CSS animation declaration / state class. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Source CSS keyframe animation unfoldMobile.

Record type: keyframe animation. Category: Transitions / Ambient and keyframe effects.

## Original source and attribution
[stepai-main/dist/styles.css:17](../source-references/stepai-main/dist/styles.css) (through line 17). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. @keyframes unfoldMobile{0%,15%{opacity:0;transform:translate(100px,20px) rotate(0deg) scale(.85)}35%{opacity:1;transform:translate(calc(100px + var(--i)*3px),20px) rotate(calc(var(--i)*-2deg))}100%{opacity:1;transform:translate(calc(var(--i)*52px),calc(var(--i)*15px)) rotate(calc(-6deg + var(--i)*2deg))}}
2. .hero-card{width:126px;left:calc(50% - 190px);animation-name:unfoldMobile!important;transform:translate(calc(var(--i)*52px),calc(var(--i)*15px)) rotate(calc(-6deg + var(--i)*2deg))}

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-4bd9b49a3e4c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-4bd9b49a3e4c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
@keyframes unfoldMobile{0%,15%{opacity:0;transform:translate(100px,20px) rotate(0deg) scale(.85)}35%{opacity:1;transform:translate(calc(100px + var(--i)*3px),20px) rotate(calc(var(--i)*-2deg))}100%{opacity:1;transform:translate(calc(var(--i)*52px),calc(var(--i)*15px)) rotate(calc(-6deg + var(--i)*2deg))}}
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
[Use the reproduction skill](../skills/fx-4bd9b49a3e4c/SKILL.md).
