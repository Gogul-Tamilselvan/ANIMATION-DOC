# folio · make Panel

ID: fx-fabbbdc9e577

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Elliptical 3D portfolio conveyor with tangent yaw and depth brightness. folio · make Panel. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/folio.js:117](../source-references/GIRL-main/folio.js) (through line 186). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. el.style.setProperty('--w', w);
2. el.style.setProperty('--h', h);
3. el.style.setProperty('--th', tier === 'front' ? 4 : 2);
4. if (spec.op) el.style.setProperty('--op', spec.op);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-fabbbdc9e577/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-fabbbdc9e577/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function makePanel(tier, cfg, i, spec, size) {
    var el = document.createElement('article');
    el.className = 'fp';
    el.dataset.tier = tier;

    var w = size ? size[0] : spec.w;
    var h = size ? size[1] : spec.h;
    el.style.setProperty('--w', w);
    el.style.setProperty('--h', h);
    el.style.setProperty('--th', tier === 'front' ? 4 : 2);
    if (spec) {
      el.dataset.accent = spec.accent || 'none';
      if (spec.op) el.style.setProperty('--op', spec.op);
    }

    var cast = document.createElement('i'); cast.className = 'fp__cast';
    var slab = document.createElement('i'); slab.className = 'fp__slab';
    var face = document.createElement('div'); face.className = 'fp__face';

    var img = document.createElement('img');
    img.alt = ''; img.decoding = 'async'; img.draggable = false;
    var n = (i % PROJECTS.length) + 1;
    img.src = IMAGE_DIR + (n < 10 ? '0' : '') + n + IMAGE_EXT;
    el.dataset.placeholder = '';                     /* until a real one lands */
    img.addEventListener('load', function () {
      delete el.dataset.placeholder;                 /* your image, untinted   */
    });
    img.addEventListener('error', function () {
      this.remove();            /* never leave a broken-image glyph */
    });
    face.appendChild(img);

    var wash = document.createElement('i'); wash.className = 'fp__wash';
    face.appendChild(wash);
    var veil = document.createElement('i'); veil.className = 'fp__veil';
    face.appendChild(veil);

    if (tier === 'front' && spec) {
      var type = document.createElement('div'); type.className = 'fp__type';
      var num = document.createElement('div'); num.className = 'fp__num';
      num.textContent = spec.n;
      var ttl = document.createElement('div'); ttl.className = 'fp__title';
      ttl.textContent = spec.title;
      type.appendChild(num); type.appendChild(ttl);
      if (spec.body) {
        var bd = document.createElement('p'); bd.className = 'fp__body';
        bd.textContent = spec.body; type.appendChild(bd);
      }
      face.appendChild(type);

      if (spec.cta !== '') {
        var cta = document.createElement('div'); cta.className = 'fp__cta';
        var lbl = document.createElement('span');
        lbl.textContent = spec.cta || 'View';
        var mk = document.createElement('span'); mk.className = 'fp__mark';
        mk.textContent = spec.type === 'note' ? '→' : '↗';
        cta.appendChild(lbl); cta.appendChild(mk);
        face.appendChild(cta);
      }
      el.dataset.index = String(i % PROJECTS.length);
    }

    el.appendChild(cast); el.appendChild(slab); el.appendChild(face);
    stage.appendChild(el);

    return { el: el, veil: veil, face: face, tier: tier, cfg: cfg,
             base: i * cfg.step, w: w, h: h,
             lastT: 1e9, lastO: -1, lastV: -1, live: false };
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
[Use the reproduction skill](../skills/fx-fabbbdc9e577/SKILL.md).
