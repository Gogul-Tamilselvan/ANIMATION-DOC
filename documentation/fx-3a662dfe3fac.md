# main · open Mega

ID: fx-3a662dfe3fac

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
main · open Mega. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Navigation & overlays / Navigation and menu animations.

## Original source and attribution
[Mahira-main/js/main.js:617](../source-references/Mahira-main/js/main.js) (through line 637). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. if (reduced || !window.gsap) { gsap && gsap.set([megaSheet, megaInner], { opacity: 1 }); return; }
2. megaTl.fromTo(megaSheet, { opacity: 0, scaleY: 0.9 }, { opacity: 1, scaleY: 1, duration: 0.38, ease: 'luxIO' }, 0)
3. .fromTo($$('.mg-col, .mg-promo', megaInner), { y: 14, opacity: 0 },
4. { y: 0, opacity: 1, duration: 0.42, ease: 'luxOut', stagger: 0.05 }, 0.08);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-3a662dfe3fac/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-3a662dfe3fac/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function openMega(key) {
    clearTimeout(megaTimer);
    if (megaKey === key) return;
    megaKey = key;
    renderMega(key);
    mega.classList.add('is-open');
    mega.setAttribute('aria-hidden', 'false');
    $$('.nav-side a[data-mega]').forEach(function (a) {
      var on = a.getAttribute('data-mega') === key;
      a.classList.toggle('is-open', on);
      a.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    syncOverlay();
    if (reduced || !window.gsap) { gsap && gsap.set([megaSheet, megaInner], { opacity: 1 }); return; }
    if (megaTl) megaTl.kill();
    megaTl = gsap.timeline();
    megaTl.fromTo(megaSheet, { opacity: 0, scaleY: 0.9 }, { opacity: 1, scaleY: 1, duration: 0.38, ease: 'luxIO' }, 0)
      .fromTo($$('.mg-col, .mg-promo', megaInner), { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: 'luxOut', stagger: 0.05 }, 0.08);
  }

```

## Customization
- `duration: 0.38`
- `ease: 'luxIO' `
- `duration: 0.42`
- `ease: 'luxOut'`
- `stagger: 0.05 `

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
[Use the reproduction skill](../skills/fx-3a662dfe3fac/SKILL.md).
