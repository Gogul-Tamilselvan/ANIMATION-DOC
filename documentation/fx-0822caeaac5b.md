# Section anchor scroll and history choreography

ID: fx-0822caeaac5b

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Original component state / clock / scroll / pointer as described. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Navigation moves with Lenis duration1.5s; fallback native smooth scrolling and1700ms stalled-scroll recovery. Back/forward restore section and intro completion gates initial hash jump.

Record type: visual behavior. Category: Scroll & storytelling / Smooth scrolling.

## Original source and attribution
[siaara-main/js/main.js:97](../source-references/siaara-main/js/main.js) (through line 182). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Navigation moves with Lenis duration1.5s; fallback native smooth scrolling and1700ms stalled-scroll recovery. Back/forward restore section and intro completion gates initial hash jump.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-0822caeaac5b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-0822caeaac5b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function scrollToTarget(sel, immediate = false) {
  const target = document.querySelector(sel);
  if (!target) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, immediate
      ? { immediate: true, force: true }
      : { duration: 1.5 });
  } else {
    target.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  }
  /* if smooth scrolling ever stalls (throttled frames), land instantly */
  setTimeout(() => {
    const r = target.getBoundingClientRect();
    if (Math.abs(r.top) > window.innerHeight) target.scrollIntoView();
  }, 1700);
}

function initNavigation() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-goto], .nav-link[href^="#"], .mm-link[href^="#"]');
    if (!link) return;
    const sel = link.dataset.goto || link.getAttribute('href');
    if (!sel || !sel.startsWith('#') || !document.querySelector(sel)) return;
    e.preventDefault();
    closeMenu();
    /* each section visit is a real history step, so browser Back walks
       Contact → Homepage naturally (Home itself records a clean URL) */
    const nextHash = sel === '#hero' ? '' : sel;
    if (nextHash !== location.hash) {
      history.pushState(null, '', nextHash || location.pathname + location.search);
    }
    scrollToTarget(sel);
  });

  /* browser Back/Forward between section entries scrolls to the right place */
  window.addEventListener('popstate', () => {
    if (!(window.__introState && window.__introState() === 'done')) return;
    const sel = location.hash && document.querySelector(location.hash) ? location.hash : '#hero';
    scrollToTarget(sel);
  });

  /* arriving with a hash (e.g. the old contact.html redirect) */
  if (location.hash && document.querySelector(location.hash)) {
    const toHash = setInterval(() => {
      if (window.__introState && window.__introState() === 'done') {
        clearInterval(toHash);
        scrollToTarget(location.hash, true);
      }
    }, 400);
  }
}

/* ── mobile menu ── */

let menuOpen = false;

function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  const menu = document.getElementById('mobileMenu');
  document.body.classList.add('menu-open');
  if (window.__lenis) window.__lenis.stop();
  menu.style.visibility = '';
  menu.classList.add('is-open');          /* CSS drives the choreography */
  menu.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  const menu = document.getElementById('mobileMenu');
  document.body.classList.remove('menu-open');
  if (window.__lenis && window.__introState && window.__introState() === 'done') {
    window.__lenis.start();
  }
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    if (!menuOpen) menu.style.visibility = 'hidden';
  }, 500);
}

function initMobileMenu() {
  document.querySelectorAll('.menu-btn').forEach((b) =>
    b.addEventListener('click', openMenu));
  document.querySelector('.mm-close').addEventListener('click', closeMenu);
```

## Customization
- `duration: 1.5 `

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
[Use the reproduction skill](../skills/fx-0822caeaac5b/SKILL.md).
