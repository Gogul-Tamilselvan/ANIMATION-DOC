# Smooth anchor and scroll-reactive header

ID: fx-b7243dda7bed

## Visual preview
[Open the original live scene](/p/gireesh-main/). Trigger: Scroll position; reversible where the source maps progress. Target: .desktop-nav a, .mobile-nav a. Status: computed state change observed.

## Description
In-page links smoothly travel to target with delayed focus and input cancellation; scroll updates header class, reading progress and hero layer transforms.

Record type: motion / transition. Category: Scroll & storytelling / Scroll & storytelling.

## Original source and attribution
[gireesh-main/interactions.js:150](../source-references/gireesh-main/interactions.js) (through line 218). Original project metadata and licensing files are retained in source-references/gireesh-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/gireesh-main/ on the library server. To reuse the exact scene in another site, copy public/projects/gireesh-main, source-references/gireesh-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. In-page links smoothly travel to target with delayed focus and input cancellation; scroll updates header class, reading progress and hero layer transforms.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-b7243dda7bed/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-b7243dda7bed/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a')];
  const sections = ['home', 'contact', 'services'].map((id) => document.getElementById(id)).filter(Boolean);
  let scrollFrame = 0;
  let focusTimer;
  let focusTarget = null;
  let highlightTimer;
  const cancelPendingFocus = () => { clearTimeout(focusTimer); focusTarget = null; };
  document.addEventListener('wheel', cancelPendingFocus, { passive: true });
  document.addEventListener('touchstart', cancelPendingFocus, { passive: true });
  document.addEventListener('keydown', cancelPendingFocus);
  document.addEventListener('pointerdown', cancelPendingFocus);
  const finishAnchorFocus = () => {
    if (!focusTarget) return;
    const target = focusTarget;
    cancelPendingFocus();
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  document.addEventListener('scrollend', finishAnchorFocus);
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || link.hasAttribute('data-book-call')) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      target.classList.add('is-visible');
      if (target.id === 'book' && motionAllowed()) {
        clearTimeout(highlightTimer);
        target.classList.add('booking-arrival');
        highlightTimer = setTimeout(() => target.classList.remove('booking-arrival'), 1800);
      }
      focusTarget = target;
      clearTimeout(focusTimer);
      focusTimer = setTimeout(finishAnchorFocus, motionAllowed() ? 1100 : 0);
    });
  });

  const updateScroll = () => {
    scrollFrame = 0;
    const scroll = window.scrollY;
    const range = Math.max(1, root.scrollHeight - innerHeight);
    root.style.setProperty('--reading-progress', Math.min(1, scroll / range));
    header.classList.toggle('is-scrolled', scroll > 24);
    let current = 'home';
    const boundary = header.getBoundingClientRect().height + innerHeight * .28;
    sections.forEach((section) => { if (section.getBoundingClientRect().top <= boundary) current = section.id; });
    if (innerHeight + scroll >= root.scrollHeight - 8) current = 'services';
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (motionAllowed() && innerWidth > 720 && scroll < hero.offsetHeight + header.offsetHeight) {
      hero.style.setProperty('--portrait-shift', Math.min(28, scroll * .055) + 'px');
    }
  };
  const queueScroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); };
  document.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  updateScroll();

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    clearTimeout(introTimer);
    hero.classList.remove('intro-active');
    root.classList.remove('intro-active');
    hero.style.removeProperty('--portrait-shift');
    revealObserver?.disconnect();
    revealElements.forEach((element) => element.classList.add('is-visible'));
    controls.forEach((control) => { control.style.removeProperty('--magnet-x'); control.style.removeProperty('--magnet-y'); });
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
[Use the reproduction skill](../skills/fx-b7243dda7bed/SKILL.md).
