# Autoplay collection rails and synchronized feature swaps

ID: fx-efefdeeb00cd

## Visual preview
[Open the original live scene](/p/geetha-main/). Trigger: Component mount or source timeline clock. Target: [data-rail]. Status: target found · motion unverified.

## Description
Visible phase rails cycle active items; arrows/keyboard/touch pause/restart; hero images crossfade, feature regions swap, sliding track translates by -100% per item, focus variables move and gold/silver tabs synchronize.

Record type: motion / transition. Category: Images & media / Image & video.

## Original source and attribution
[geetha-main/js/sections.js:185](../source-references/geetha-main/js/sections.js) (through line 370). Original project metadata and licensing files are retained in source-references/geetha-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/geetha-main/ on the library server. To reuse the exact scene in another site, copy public/projects/geetha-main, source-references/geetha-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Visible phase rails cycle active items; arrows/keyboard/touch pause/restart; hero images crossfade, feature regions swap, sliding track translates by -100% per item, focus variables move and gold/silver tabs synchronize.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-efefdeeb00cd/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-efefdeeb00cd/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  /* autoplay collection rails ----------------------------------------------
     `data-rail` hosts `[data-rail-item]` children plus optional
     `[data-rail-dots]`, `[data-rail-prev]`, `[data-rail-next]` controls.
     `data-direction="ltr|rtl"` sets the autoplay direction, `data-interval`
     the pace (ms). Autoplay runs only while the rail is on screen, pauses on
     hover / touch / focus and resumes a few seconds after the interaction
     ends, and never runs under prefers-reduced-motion. Every change fires a
     `railchange` event so later sections can sync a featured product.       */
  document.querySelectorAll('[data-rail]').forEach((rail) => {
    const items = Array.from(rail.querySelectorAll('[data-rail-item]'));
    if (items.length < 2) return;
    const dotsHost = rail.querySelector('[data-rail-dots]');
    const dots = [];
    if (dotsHost) {
      items.forEach(() => dots.push(dotsHost.appendChild(document.createElement('i'))));
    }
    const interval = parseInt(rail.dataset.interval, 10) || 2800;
    const step = rail.dataset.direction === 'rtl' ? -1 : 1;
    let active = Math.max(0, items.findIndex((el) => el.classList.contains('is-active')));
    let timer = 0;
    let resumeTimer = 0;
    let visible = false;

    // a rail inside a phased section only acts during its own phase: not yet
    // arrived (data-at without .is-past) or already folded away (.is-out)
    const railOn = () => !rail.classList.contains('is-out') &&
      (!rail.hasAttribute('data-at') || rail.classList.contains('is-past'));

    function render() {
      items.forEach((el, i) => el.classList.toggle('is-active', i === active));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === active));
      rail.dispatchEvent(new CustomEvent('railchange', { detail: { index: active }, bubbles: true }));
    }

    function goTo(i) {
      active = (i + items.length) % items.length;
      render();
    }

    function start() {
      if (timer || reduceMotion.matches || !visible || rail.hasAttribute('data-rail-manual')) return;
      timer = window.setInterval(() => { if (railOn()) goTo(active + step); }, interval);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = 0; }
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = 0; }
    }

    function pauseThenResume() {
      stop();
      resumeTimer = window.setTimeout(start, 4000);
    }

    items.forEach((el, i) => el.addEventListener('click', () => { goTo(i); pauseThenResume(); }));
    // controls usually live inside the rail; `data-rail-scope` on an ancestor
    // lets sibling arrows (outside the list) drive it too
    const scope = rail.closest('[data-rail-scope]') || rail;
    scope.querySelector('[data-rail-prev]')?.addEventListener('click', () => { goTo(active - 1); pauseThenResume(); });
    scope.querySelector('[data-rail-next]')?.addEventListener('click', () => { goTo(active + 1); pauseThenResume(); });
    rail.addEventListener('pointerenter', stop);
    rail.addEventListener('pointerleave', () => { resumeTimer = window.setTimeout(start, 1200); });
    rail.addEventListener('focusin', stop);
    rail.addEventListener('focusout', () => { resumeTimer = window.setTimeout(start, 1200); });

    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0.25 }).observe(rail);

    /* featured-piece sync: `data-rail-feature` names a region whose
       [data-f="..."] slots crossfade to the active item's data-* values     */
    const featureSel = rail.dataset.railFeature;
    if (featureSel) {
      const region = document.querySelector(featureSel);
      if (region) {
        let firstSync = true;
        const fill = () => {
          const d = items[active].dataset;
          region.querySelectorAll('[data-f]').forEach((slot) => {
            const v = d['f' + slot.dataset.f];
            if (v !== undefined) slot.innerHTML = v;
          });
        };
        rail.addEventListener('railchange', () => {
          if (firstSync) { firstSync = false; fill(); return; }
          region.classList.add('is-swapping');
          window.setTimeout(() => { fill(); region.classList.remove('is-swapping'); }, 230);
        });
      }
    }

    render();
  });

  /* sliding track: a rail whose item list carries `data-rail-track` moves as
     one strip (translateX by index) instead of crossfading in place, so
     next/prev reads as the cards physically sliding across.                 */
  document.querySelectorAll('[data-rail-track]').forEach((track) => {
    const rail = track.closest('[data-rail]');
    if (!rail) return;
    // each item's flex-basis is 100% of the track's own box (it overflows
    // rather than the track growing), so one step is -100%, not -100%/count
    rail.addEventListener('railchange', (e) => {
      track.style.transform = `translateX(${e.detail.index * -100}%)`;
    });
  });

  /* hero-image sync: a rail with `data-rail-hero="#sel"` crossfades that
     target's <img>/<source> to the active item's `data-hero`/`data-hero-webp`
     - the same "selection swaps a featured display" language as the text
     featured-piece sync above, extended to swap an image instead.           */
  document.querySelectorAll('[data-rail]').forEach((rail) => {
    const heroSel = rail.dataset.railHero;
    if (!heroSel) return;
    const hero = document.querySelector(heroSel);
    const img = hero?.querySelector('img');
    const source = hero?.querySelector('source');
    if (!img) return;
    const items = Array.from(rail.querySelectorAll('[data-rail-item]'));
    let firstSync = true;
    rail.addEventListener('railchange', (e) => {
      const d = items[e.detail.index].dataset;
      const swap = () => {
        if (source && d.heroWebp) source.srcset = d.heroWebp;
        if (d.hero) img.src = d.hero;
      };
      if (firstSync) { firstSync = false; swap(); return; }
      hero.classList.add('is-swapping');
      window.setTimeout(() => { swap(); hero.classList.remove('is-swapping'); }, 260);
    });
  });

  /* collection-focus sync: a rail whose items carry `data-focus` gently
     emphasises the matching staged piece (and its `data-bkey` annotation)
     when the active card changes - selection never rearranges the stage    */
  document.querySelectorAll('[data-rail]').forEach((rail) => {
    if (!rail.querySelector('[data-focus]')) return;
    const scope = rail.closest('section') || document;
    rail.addEventListener('railchange', (e) => {
      // phased rails (gold vs silver collection) only steer the stage while
      // their own phase is on stage
      if (rail.classList.contains('is-out') ||
          (rail.hasAttribute('data-at') && !rail.classList.contains('is-past'))) return;
      const items = Array.from(rail.querySelectorAll('[data-rail-item]'));
      const key = items[e.detail.index]?.dataset.focus;
      scope.querySelectorAll('.is-focus').forEach((el) => el.classList.remove('is-focus'));
      if (!key) return;
      scope.querySelectorAll(`.gjbn__bangle--${key}, [data-bkey="${key}"]`)
        .forEach((el) => el.classList.add('is-focus'));
    });
  });

  /* metal tabs: `data-metal-tabs` hosts buttons with `data-metal="gold|silver"`;
     clicking one shows the sibling `[data-metal-panel]` with the matching
     value and hides the rest via `.is-out` - the same class the rail
     controller above already treats as "not on stage" (autoplay pauses,
     focus-sync ignores it), so a hidden metal's rail goes quiet for free. */
  document.querySelectorAll('[data-metal-tabs]').forEach((tabs) => {
    const root = tabs.closest('section') || tabs.parentElement;
    const buttons = Array.from(tabs.querySelectorAll('[data-metal]'));
    const panels = Array.from(root.querySelectorAll('[data-metal-panel]'));
    function apply(metal) {
      root.setAttribute('data-active-metal', metal);
      buttons.forEach((b) => {
        const on = b.dataset.metal === metal;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      panels.forEach((p) => {
        const on = p.dataset.metalPanel === metal;
        p.classList.toggle('is-out', !on);
        p.querySelectorAll('[data-rail]').forEach((r) => r.classList.toggle('is-out', !on));
      });
      // rails sharing one `data-rail-feature` target overwrite each other on
      // setup (each fills it once); re-sync from the rail that's now visible
      const shownRail = root.querySelector(`[data-metal-panel="${metal}"] [data-rail]`);
      if (shownRail) {
        const items = Array.from(shownRail.querySelectorAll('[data-rail-item]'));
        const index = Math.max(0, items.findIndex((el) => el.classList.contains('is-active')));
        shownRail.dispatchEvent(new CustomEvent('railchange', { detail: { index }, bubbles: true }));
      }
    }
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.metal)));
    apply(buttons.find((b) => b.classList.contains('is-active'))?.dataset.metal || buttons[0]?.dataset.metal);
  });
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
[Use the reproduction skill](../skills/fx-efefdeeb00cd/SKILL.md).
