# Viewport color flood handoff

ID: fx-7bb13cc7c1c3

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: Load / scroll / simulated conversation / interaction. Target: .flood-layer. Status: computed state change observed.

## Description
Sections with data-flood wash page in their color. Smooth enter .85vh to .32vh multiplied by inverse exit .92vh to .42vh sets opacity; strongest zone controls color and browser theme.

Record type: motion / transition. Category: Visual treatments / Background effects.

## Original source and attribution
[stepai-main/dist/live/flood.js:5](../source-references/stepai-main/dist/live/flood.js) (through line 32). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Sections with data-flood wash page in their color. Smooth enter .85vh to .32vh multiplied by inverse exit .92vh to .42vh sets opacity; strongest zone controls color and browser theme.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-7bb13cc7c1c3/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-7bb13cc7c1c3/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export function initFlood() {
  const zones = $$('[data-flood]');
  const layer = $('.flood-layer');
  const theme = $('meta[name="theme-color"]');
  if (!zones.length || !layer) return;
  let frame = 0;

  function update() {
    frame = 0;
    const vh = innerHeight;
    let strongest = 0, colour = zones[0].dataset.flood;
    zones.forEach(zone => {
      const rect = zone.getBoundingClientRect();
      const enter = smooth(vh * .85, vh * .32, rect.top);
      const exit = smooth(vh * .92, vh * .42, rect.bottom);
      const amount = enter * (1 - exit);
      zone.style.setProperty('--fl', amount.toFixed(3));
      if (amount > strongest) { strongest = amount; colour = zone.dataset.flood; }
    });
    layer.style.backgroundColor = colour;
    layer.style.opacity = strongest.toFixed(3);
    theme?.setAttribute('content', strongest > .5 ? colour : '#fcfcfc');
  }
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request, { passive: true });
  update();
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
[Use the reproduction skill](../skills/fx-7bb13cc7c1c3/SKILL.md).
