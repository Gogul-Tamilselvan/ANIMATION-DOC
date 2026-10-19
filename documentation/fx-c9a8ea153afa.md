# Fullscreen product-search overlay choreography

ID: fx-c9a8ea153afa

## Visual preview
[Open the original live scene](/p/siaara-main/account.html). Trigger: Original component state / clock / scroll / pointer as described. Target: #searchOverlay. Status: target visible on alternate route · motion unverified.

## Description
Open removes visibility guard and adds is-open/menu-open. Input focuses140ms later; close removes classes and delays visibilityhidden500ms to allow CSS exit. Escape and close controls share lifecycle.

Record type: interaction state. Category: Navigation & overlays / Navigation.

## Original source and attribution
[siaara-main/js/search.js:10](../source-references/siaara-main/js/search.js) (through line 81). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/account.html on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Open removes visibility guard and adds is-open/menu-open. Input focuses140ms later; close removes classes and delays visibilityhidden500ms to allow CSS exit. Escape and close controls share lifecycle.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-c9a8ea153afa/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-c9a8ea153afa/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export function initSearch() {
  const overlay = document.createElement('div');
  overlay.id = 'searchOverlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.visibility = 'hidden';
  overlay.innerHTML = `
    <button class="mm-close" aria-label="Close search">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
    </button>
    <div class="so-inner">
      <label class="so-field">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2" stroke="currentColor" stroke-width="1.4"/><path d="m15.2 15.2 4.6 4.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        <input id="soInput" type="search" autocomplete="off" data-i18n-ph="com.searchPh" placeholder="Search sarees, colours, collections…" aria-label="Search">
      </label>
      <ul id="soResults"></ul>
    </div>`;
  document.body.appendChild(overlay);

  const input = overlay.querySelector('#soInput');
  const list = overlay.querySelector('#soResults');

  const open = () => {
    overlay.style.visibility = '';
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    setTimeout(() => input.focus(), 140);
  };
  const close = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    setTimeout(() => {
      if (!overlay.classList.contains('is-open')) overlay.style.visibility = 'hidden';
    }, 500);
  };

  overlay.querySelector('.mm-close').addEventListener('click', close);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });
  document.querySelectorAll('.search-btn').forEach((b) => b.addEventListener('click', open));

  const render = () => {
    const L = getLang();
    const q = input.value;
    const results = searchProducts(q).slice(0, 8);
    if (results.length) {
      list.innerHTML = results.map((p) => {
        const type = typeByKey(p.sareeType);
        return `
        <li><a href="product.html?p=${p.slug}">
          <img src="${p.cards[0]}" alt="" loading="lazy">
          <span class="so-main">
            <span class="so-name">${p.name[L]}</span>
            <span class="so-type">${type ? type.name[L] : ''}</span>
          </span>
          <span class="so-price">${formatPrice(p.price)}</span>
        </a></li>`;
      }).join('');
    } else if (q.trim().length >= 2) {
      list.innerHTML = `<li class="so-none">${t('com.noResults')}</li>`;
    } else {
      list.innerHTML = '';
    }
  };
  input.addEventListener('input', render);
  /* refresh open results when the language flips */
  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => {
    if (overlay.classList.contains('is-open')) render();
  }));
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
[Use the reproduction skill](../skills/fx-c9a8ea153afa/SKILL.md).
