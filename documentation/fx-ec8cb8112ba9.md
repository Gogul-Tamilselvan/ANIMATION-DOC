# shop · add Now

ID: fx-ec8cb8112ba9

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
shop · add Now. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[Mahira-main/js/shop.js:618](../source-references/Mahira-main/js/shop.js) (through line 644). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. var rel = S.inSub(pr.cat, pr.sub).filter(function (x) { return x.id !== pr.id; });
2. if (rel.length < 4) rel = rel.concat(S.inCat(pr.cat).filter(function (x) { return x.id !== pr.id && rel.indexOf(x) < 0; }));
3. gsap.fromTo('.p-gal', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'luxIO', delay: 0.15 });
4. gsap.fromTo($$('.p-info > *'), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: 'luxOut', stagger: 0.07, delay: 0.4 });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-ec8cb8112ba9/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-ec8cb8112ba9/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    function addNow() { Cart.add(pr.id, chosen.color, chosen.size, chosen.qty); }
    $('#pAdd').addEventListener('click', function () { addNow(); openAdded(pr, chosen); });
    $('#pBuy').addEventListener('click', function () { addNow(); location.href = 'cart.html'; });

    /* accordions */
    $$('.p-acc-h').forEach(function (h) {
      h.addEventListener('click', function () {
        var open = h.parentNode.classList.toggle('is-open');
        h.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    /* related */
    var rel = S.inSub(pr.cat, pr.sub).filter(function (x) { return x.id !== pr.id; });
    if (rel.length < 4) rel = rel.concat(S.inCat(pr.cat).filter(function (x) { return x.id !== pr.id && rel.indexOf(x) < 0; }));
    rel = rel.slice(0, 4);
    if (rel.length) { $('#pRelGrid').innerHTML = rel.map(cardHTML).join(''); wireWishButtons($('#pRelGrid')); }
    else { $('#pRelated').style.display = 'none'; }

    revealPage();
    if (!reduced && window.gsap) {
      gsap.fromTo('.p-gal', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'luxIO', delay: 0.15 });
      gsap.fromTo($$('.p-info > *'), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: 'luxOut', stagger: 0.07, delay: 0.4 });
    }
    revealCards('#pRelGrid .pc', 0.2);
  }

```

## Customization
- `duration: 1.1`
- `ease: 'luxIO'`
- `delay: 0.15 `
- `duration: 0.75`
- `ease: 'luxOut'`
- `stagger: 0.07`
- `delay: 0.4 `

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
[Use the reproduction skill](../skills/fx-ec8cb8112ba9/SKILL.md).
