# experience · update

ID: fx-64fb352dfa7c

## Visual preview
[Open the original live scene](/p/hidden-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
experience · update. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[hidden-main/experience.js:264](../source-references/hidden-main/experience.js) (through line 288). Original project metadata and licensing files are retained in source-references/hidden-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/hidden-main/ on the library server. To reuse the exact scene in another site, copy public/projects/hidden-main, source-references/hidden-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. bar.style.transform = `scaleX(${progress.toFixed(4)})`;
2. ring.style.strokeDashoffset = (1 - progress).toFixed(4);
3. toTop.addEventListener('click', () => (smooth ? smooth.to(0) : scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' })));

Source conditions: []
Related files: ./catalogue.js, ./logic.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-64fb352dfa7c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-64fb352dfa7c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function update() {
    frame = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.min(1, scrollY / max);
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    ring.style.strokeDashoffset = (1 - progress).toFixed(4);
    const showTop = scrollY > innerHeight * .9;
    toTop.classList.toggle('show', showTop); toTop.inert = !showTop;
    const y = scrollY;
    if (narrow.matches) { if (y > lastY + 3) tucked = true; else if (y < lastY - 3) tucked = false; } else tucked = false;
    lastY = y;
    const showBook = !tucked && !document.body.classList.contains('app-mode') && y > hero.offsetTop + hero.offsetHeight - innerHeight * .4 && !finderVisible && !footerVisible && !document.body.classList.contains('locked');
    book.classList.toggle('show', showBook); book.inert = !showBook;
    document.body.classList.toggle('book-bar-on', showBook);
  }
  addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update, { passive: true });
  addEventListener('hashchange', () => requestAnimationFrame(update));
  toTop.addEventListener('click', () => (smooth ? smooth.to(0) : scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' })));
  const cheapest = Math.min(...stays.map(stay => stay.price));
  $('#book-bar-price').innerHTML = `${stays.length} homes, from <strong>${formatPrice(cheapest)}</strong> a night`;
  update();
}

/* Hyderabad local time in the header. */
```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: [{"status":"blocked","errors":[],"evidence":null}]

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-64fb352dfa7c/SKILL.md).
