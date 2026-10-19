# Reusable garment spotlight controller

ID: fx-dc26aee2341f

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Load / viewport / pointer according to module. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Shared pointer/focus spotlight assigns active card and clears state on leave.

Record type: visual behavior. Category: Layouts & cards / Cards and grids.

## Original source and attribution
[siaara-main/js/spotlight.js:1](../source-references/siaara-main/js/spotlight.js) (through line 61). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Shared pointer/focus spotlight assigns active card and clears state on leave.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/layouts-cards/fx-dc26aee2341f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/layouts-cards/fx-dc26aee2341f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
/* ═══════════════════════════════════════════════
   spotlight — the shared editorial focus system.
   .is-hot   = pointer/keyboard preview
   .is-active = chosen card
   container.has-spotlight quiets the siblings.
   Styling lives in each section's CSS; this only
   conducts the state.
   ═══════════════════════════════════════════════ */

export function createSpotlight(container, cards, onChange) {
  let hot = null;
  let active = null;
  let armed = false;

  function paint() {
    cards.forEach((c, i) => {
      c.classList.toggle('is-active', i === active);
      c.classList.toggle('is-hot', i === hot && i !== active);
    });
    container.classList.toggle('has-spotlight', active !== null || hot !== null);
    if (onChange) onChange({ hot, active });
  }

  cards.forEach((card, i) => {
    /* a card that represents a collection IS the link — tapping anywhere
       on it navigates (inner links keep their own destinations); hover
       remains the preview. Cards without a destination keep the old
       tap-to-select behaviour. */
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      if (card.dataset.href) { window.location.href = card.dataset.href; return; }
      if (!armed) return;
      active = active === i ? null : i;   /* re-tap gently releases */
      paint();
    });
    card.addEventListener('focusin', () => {
      if (!armed) return;
      hot = i; paint();
    });
    card.addEventListener('focusout', () => {
      if (hot === i) { hot = null; paint(); }
    });
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) {
        e.preventDefault();
        if (card.dataset.href) { window.location.href = card.dataset.href; return; }
        if (!armed) return;
        active = active === i ? null : i;
        paint();
      }
    });
  });

  if (window.matchMedia('(hover: hover)').matches) {
    cards.forEach((card, i) => {
      card.addEventListener('pointerenter', () => {
        if (!armed) return;
        hot = i; paint();
      });
      card.addEventListener('pointerleave', () => {
        if (hot === i) { hot = null; paint(); }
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
[Use the reproduction skill](../skills/fx-dc26aee2341f/SKILL.md).
