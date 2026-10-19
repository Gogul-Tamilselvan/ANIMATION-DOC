# Four-frame row with forward-to-camera active print transitions · paint

ID: fx-9cd449b65cfb

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Four-frame row with forward-to-camera active print transitions. story · paint. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/story.js:139](../source-references/GIRL-main/story.js) (through line 186). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. pn.el.style.transform =
2. if (qo !== pn.lastO) { pn.el.style.setProperty('--o', qo); pn.lastO = qo; }
3. if (qv !== pn.lastV) { pn.veil.style.setProperty('--v', qv); pn.lastV = qv; }
4. section.style.setProperty('--p', p.toFixed(4));

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-9cd449b65cfb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-9cd449b65cfb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function paint() {
    for (var i = 0; i < panels.length; i++) {
      var q = pose(i, p);
      var pn = panels[i];
      var key = (q.x * SU).toFixed(1) + '|' + (q.z * SU).toFixed(1) + '|' + q.ry.toFixed(2);
      if (key !== pn.lastKey) {
        pn.el.style.transform =
          'translate3d(' + (q.x * SU).toFixed(1) + 'px,' + (q.y * SU).toFixed(1) + 'px,'
                         + (q.z * SU).toFixed(1) + 'px) rotateY(' + q.ry.toFixed(2) + 'deg)';
        pn.lastKey = key;
      }
      var qo = Math.round(q.o * 100) / 100, qv = Math.round(q.v * 100) / 100;
      if (qo !== pn.lastO) { pn.el.style.setProperty('--o', qo); pn.lastO = qo; }
      if (qv !== pn.lastV) { pn.veil.style.setProperty('--v', qv); pn.lastV = qv; }

      var live = true;                    /* every frame is clickable */
      if (live !== pn.live) { pn.el.classList.toggle('is-live', live); pn.live = live; }
    }

    var act = clamp(Math.round(p), 0, STATES - 1);
    if (act !== activeIdx) {
      activeIdx = act;
      for (var j = 0; j < panels.length; j++) {
        var on = j === act;
        if (on !== panels[j].active) {
          panels[j].el.classList.toggle('is-active', on);
          panels[j].active = on;
        }
      }
      /* caption swap: quick dip, new line, back up */
      if (cap) {
        cap.classList.add('is-swapping');
        (function (k) {
          setTimeout(function () {
            if (activeIdx !== k) return;
            capNum.textContent = '0' + (k + 1);
            capTxt.textContent = FRAMES[k].caption;
            cap.classList.remove('is-swapping');
          }, reduce ? 0 : 240);
        })(act);
      }
    }
    section.style.setProperty('--p', p.toFixed(4));
  }

  /* =========================================================================
     6 · LOOP  —  glide, then stop dead
     ====================================================================== */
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
[Use the reproduction skill](../skills/fx-9cd449b65cfb/SKILL.md).
