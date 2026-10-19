# Liveping keyframe effect

ID: fx-adbf44ce0a92

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: CSS animation declaration / state class. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Source CSS keyframe animation livePing.

Record type: keyframe animation. Category: Transitions / Ambient and keyframe effects.

## Original source and attribution
[stepai-main/dist/live.css:8](../source-references/stepai-main/dist/live.css) (through line 8). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. @keyframes livePing { 0% { box-shadow: 0 0 0 0 rgb(47 191 113 / .55) } 80%, 100% { box-shadow: 0 0 0 8px rgb(47 191 113 / 0) } }
2. .mega-live i { width: 7px; height: 7px; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }
3. .live-chip-dot { width: 7px; height: 7px; border-radius: 50%; background: #2fbf71; flex-shrink: 0; animation: livePing 1.8s infinite }
4. #journey-explorer.autoplay-running .autoplay-toggle i { animation: livePing 1.8s infinite }
5. .dp-live i { width: 6px; height: 6px; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }
6. .li-live i { width: 7px; height: 7px; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }
7. .flow-state.running i { animation: livePing 1.8s infinite }
8. .footer-kicker .live-chip-dot { animation: livePing 1.8s infinite }
9. .vp-state.live i { width: .55em; height: .55em; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-adbf44ce0a92/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-adbf44ce0a92/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
@keyframes livePing { 0% { box-shadow: 0 0 0 0 rgb(47 191 113 / .55) } 80%, 100% { box-shadow: 0 0 0 8px rgb(47 191 113 / 0) } }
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
[Use the reproduction skill](../skills/fx-adbf44ce0a92/SKILL.md).
