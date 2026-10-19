# Tilted designer orbit with threshold-driven panel and mood reveals · apply

ID: fx-f3ee0b203ffe

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Tilted designer orbit with threshold-driven panel and mood reveals. looks · apply. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GIRL-main/looks.js:160](../source-references/GIRL-main/looks.js) (through line 196). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. if (rule) rule.style.setProperty('--pip', (30 + active * 14) + '%');
2. var tiltS = Math.sin(TILT * Math.PI / 180);
3. var tiltC = Math.cos(TILT * Math.PI / 180);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-f3ee0b203ffe/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-f3ee0b203ffe/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function apply() {
    var P = progress();
    var k = Math.min(STATES - 2, Math.floor(P));
    if (P <= 0) k = 0;
    var f = clamp(P - k, 0, 1);

    /* the ring: most of its travel happens in the first 55% of a state */
    spinT = -(k + smooth(0, 0.55, f)) * (360 / STATES);

    var active = f >= T_SEAT ? k + 1 : k;
    var panel  = f < T_OUT ? k : (f >= T_PANEL ? k + 1 : -1);
    var image  = f >= T_SWAP ? k + 1 : k;
    if (P <= 0) { active = 0; panel = 0; image = 0; }

    if (active !== sActive) {
      sActive = active;
      section.dataset.active = String(active);
      if (rule) rule.style.setProperty('--pip', (30 + active * 14) + '%');
    }
    if (panel !== sPanel) {
      sPanel = panel;
      for (var i = 0; i < panelEls.length; i++)
        panelEls[i].classList.toggle('is-in', i === panel);
    }
    if (image !== sImage) {
      sImage = image;
      for (var j = 0; j < lookEls.length; j++) {
        lookEls[j].classList.toggle('is-front', j === image);
        lookEls[j].classList.toggle('is-gone',  j <  image);
      }
    }
  }

  /* node placement on the tilted orbit — top of the ring is nearest */
  var tiltS = Math.sin(TILT * Math.PI / 180);
  var tiltC = Math.cos(TILT * Math.PI / 180);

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
[Use the reproduction skill](../skills/fx-f3ee0b203ffe/SKILL.md).
