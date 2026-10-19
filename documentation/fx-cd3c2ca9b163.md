# shop · view Track

ID: fx-cd3c2ca9b163

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
shop · view Track. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[Mahira-main/js/shop.js:898](../source-references/Mahira-main/js/shop.js) (through line 943). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. if (!reduced && window.gsap) gsap.fromTo($$('.trk'), { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'luxOut', stagger: 0.09, delay: 0.3 });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-cd3c2ca9b163/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-cd3c2ca9b163/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function viewTrack() {
    var all = Orders.all();
    var o = Orders.byId(qs('o')) || all[0];
    if (!o) {
      $('#trkWrap').innerHTML = '<div class="cart-empty"><p>No orders yet.</p><em>Your orders will appear here.</em>' +
        '<a class="sh-cta" href="category.html?c=women"><span class="sh-cta-l">Start Shopping</span></a></div>';
      revealPage(); return;
    }
    /* the stage advances with elapsed time so tracking feels alive */
    var mins = (Date.now() - o.placed) / 60000;
    var stage = mins > 8 ? 4 : mins > 5 ? 3 : mins > 3 ? 2 : mins > 1 ? 1 : 0;

    $('#trkNum').textContent = '#' + o.id;
    $('#trkWhen').textContent = new Date(o.placed).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    $('#trkSteps').innerHTML = STAGES.map(function (s, i) {
      return '<li class="trk' + (i <= stage ? ' is-done' : '') + (i === stage ? ' is-now' : '') + '">' +
        '<span class="trk-dot" aria-hidden="true"><svg viewBox="0 0 14 11"><path d="M1 5.6 5 9.6 13 1.4"/></svg></span>' +
        '<span class="trk-b"><b>' + esc(s.t) + '</b><em>' + esc(s.d) + '</em>' +
        (i === 0 ? '<i>' + new Date(o.placed).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</i>' : '') +
        '</span></li>';
    }).join('');
    $('#trkLines').innerHTML = o.lines.map(function (l) {
      return '<div class="ok-l"><img src="' + l.img + '" alt="' + esc(l.title) + '">' +
        '<span><b>' + esc(l.title) + '</b><em>Qty: ' + l.qty + '</em></span><i>' + money(l.price * l.qty) + '</i></div>';
    }).join('');
    $('#trkTotal').textContent = money(o.totals.total);
    $('#trkAddr').innerHTML = o.address ? (esc(o.address.name) + '<br>' + esc(o.address.line) + '<br>' + esc(o.address.city)) : '';

    /* order history */
    if (all.length > 1) {
      $('#trkHist').innerHTML = all.map(function (x) {
        return '<a class="trk-h' + (x.id === o.id ? ' is-on' : '') + '" href="track.html?o=' + x.id + '">' +
          '<b>#' + x.id + '</b><em>' + new Date(x.placed).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) + '</em>' +
          '<i>' + money(x.totals.total) + '</i></a>';
      }).join('');
    } else { $('#trkHistWrap').style.display = 'none'; }

    revealPage();
    if (!reduced && window.gsap) gsap.fromTo($$('.trk'), { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'luxOut', stagger: 0.09, delay: 0.3 });
  }

  /* ============================================================
     DISPATCH
     ============================================================ */
  var views = { category: viewCategory, shop: viewShop, product: viewProduct,
                cart: viewCart, checkout: viewCheckout, order: viewOrder, track: viewTrack };
```

## Customization
- `duration: 0.6`
- `ease: 'luxOut'`
- `stagger: 0.09`
- `delay: 0.3 `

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
[Use the reproduction skill](../skills/fx-cd3c2ca9b163/SKILL.md).
