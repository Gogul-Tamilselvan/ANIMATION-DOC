# scenes · kinds Scene

ID: fx-e5995b20cbbe

## Visual preview
[Open the original live scene](/p/hidden-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
scenes · kinds Scene. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[hidden-main/scenes.js:243](../source-references/hidden-main/scenes.js) (through line 285). Original project metadata and licensing files are retained in source-references/hidden-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/hidden-main/ on the library server. To reuse the exact scene in another site, copy public/projects/hidden-main, source-references/hidden-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. const homes = stays.filter(stay => categoryOf(stay) === kind);
2. $(`.filters [data-filter="${button.dataset.showKind}"]`)?.click();
3. smooth.to(results.getBoundingClientRect().top + scrollY - 90);
4. const open = ease(segment(p, .12, .5));
5. const a = lerp(47, 0, open), b = lerp(53, 100, open), c = lerp(51, 100, open), d = lerp(45, 0, open);
6. photo.style.clipPath = `polygon(${a}% 0, ${b}% 0, ${c}% 100%, ${d}% 100%)`;
7. photo.style.transform = `translate3d(0, ${((.5 - p) * 80).toFixed(1)}px, 0)`;
8. const shown = easeOut(segment(p, .2 + i * .035, .34 + i * .035));
9. letter.style.opacity = (.12 + shown * .88).toFixed(3);
10. letter.style.transform = `translate3d(0, ${((1 - shown) * 40).toFixed(1)}px, 0)`;
11. meta.style.transform = `translate3d(0, ${((.5 - p) * 140).toFixed(1)}px, 0)`;

Source conditions: []
Related files: ./catalogue.js, ./logic.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-e5995b20cbbe/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-e5995b20cbbe/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function kindsScene() {
  const list = $('#kinds-list');
  if (!list) return;
  const kinds = [
    ['villa', 'Villas', '1613977257363-707ba9348227', 'Pools, lawns and room for everyone'],
    ['heritage', 'Heritage', '1600121848594-d8644e57abab', 'Courtyards, teak and a sense of history'],
    ['city', 'City', '1600210492486-724fe5c67fb0', 'A considered base for work and the week']
  ];
  list.innerHTML = kinds.map(([kind, word, photo, line], index) => {
    const homes = stays.filter(stay => categoryOf(stay) === kind);
    const from = Math.min(...homes.map(stay => stay.price)), most = Math.max(...homes.map(stay => stay.guests));
    return `<article class="kind" data-kind="${kind}">
      <div class="kind-meta"><span class="kind-index">${index + 1}</span><p>${homes.length} ${homes.length === 1 ? 'home' : 'homes'}<br>Up to ${most} guests</p><p class="kind-price">From ${formatPrice(from)} a night</p></div>
      <h3 class="kind-word display" aria-label="${word}">${[...word].map(letter => `<span aria-hidden="true">${letter}</span>`).join('')}</h3>
      <figure class="kind-photo"><img src="./assets/${photo}-1600.webp" srcset="./assets/${photo}-800.webp 800w, ./assets/${photo}-1600.webp 1600w" sizes="(max-width:700px) 80vw, 34vw" alt="" loading="lazy"></figure>
      <div class="kind-copy"><p class="hs-body">${line}. ${homes.map(stay => escapeHTML(stay.name)).join(', ')}.</p><button type="button" class="hs-link" data-show-kind="${kind}">See the ${word.toLowerCase()} homes</button></div>
    </article>`;
  }).join('');
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-show-kind]');
    if (!button) return;
    $(`.filters [data-filter="${button.dataset.showKind}"]`)?.click();
    const results = $('#collection-results');
    smooth.to(results.getBoundingClientRect().top + scrollY - 90);
  });
  $$('.kind', list).forEach(item => {
    const photo = $('.kind-photo', item), letters = $$('.kind-word span', item), meta = $('.kind-meta', item);
    addScene(item, p => {
      const open = ease(segment(p, .12, .5));
      // From a slanted sliver to the full frame.
      const a = lerp(47, 0, open), b = lerp(53, 100, open), c = lerp(51, 100, open), d = lerp(45, 0, open);
      photo.style.clipPath = `polygon(${a}% 0, ${b}% 0, ${c}% 100%, ${d}% 100%)`;
      photo.style.transform = `translate3d(0, ${((.5 - p) * 80).toFixed(1)}px, 0)`;
      letters.forEach((letter, i) => {
        const shown = easeOut(segment(p, .2 + i * .035, .34 + i * .035));
        letter.style.opacity = (.12 + shown * .88).toFixed(3);
        letter.style.transform = `translate3d(0, ${((1 - shown) * 40).toFixed(1)}px, 0)`;
      });
      meta.style.transform = `translate3d(0, ${((.5 - p) * 140).toFixed(1)}px, 0)`;
    }, { pinned: false });
  });
}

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
[Use the reproduction skill](../skills/fx-e5995b20cbbe/SKILL.md).
