# Live header vertical ticker

ID: fx-81e6cce83a7e

## Visual preview
[Open the original live scene](/p/stepai-main/). Trigger: Pointer / scroll / demo bus. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Current text rises-120%/fades240ms then incoming text rises from120% over460ms; cancels prior animations.

Record type: motion / transition. Category: Typography / Text and typography.

## Original source and attribution
[stepai-main/dist/live/header.js:120](../source-references/stepai-main/dist/live/header.js) (through line 159). Original project metadata and licensing files are retained in source-references/stepai-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/stepai-main/ on the library server. To reuse the exact scene in another site, copy public/projects/stepai-main, source-references/stepai-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Current text rises-120%/fades240ms then incoming text rises from120% over460ms; cancels prior animations.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-81e6cce83a7e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-81e6cce83a7e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function swap(el, value) {
    if (reduced() || !el.animate) { el.textContent = value; return; }
    el.getAnimations().forEach(animation => animation.cancel());
    const out = el.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-120%)', opacity: 0 }], { duration: 240, easing: 'ease-in', fill: 'forwards' });
    out.onfinish = () => {
      el.textContent = value;
      el.animate([{ transform: 'translateY(120%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' });
      out.cancel();
    };
  }
  bus.on('message', ({ channel, text }) => tickers.forEach(el => swap(el, `${channel} · ${text}`)));
  const megaQ = $('#mega-q'), megaA = $('#mega-a');
  bus.on('exchange', ({ question, answer }) => {
    [[megaQ, question], [megaA, answer]].forEach(([el, value], i) => {
      if (!el) return;
      if (reduced() || !el.animate) { el.textContent = value; return; }
      setTimeout(() => {
        el.getAnimations().forEach(animation => animation.cancel());
        const out = el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 200, fill: 'forwards' });
        out.onfinish = () => {
          el.textContent = value;
          el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
          out.cancel();
        };
      }, i * 220);
    });
  });

  // Full-screen menu on small screens.
  function setMobile(open) {
    document.body.classList.toggle('mobile-menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobile.inert = !open;
    document.documentElement.classList.toggle('scroll-locked', open);
  }
  burger.addEventListener('click', () => setMobile(!document.body.classList.contains('mobile-menu-open')));
  mobile.addEventListener('click', event => { if (event.target.closest('a,button')) setMobile(false); });
  matchMedia('(min-width: 900px)').addEventListener('change', event => { if (event.matches) setMobile(false); });
}
```

## Customization
- `duration: 240`
- `duration: 460`
- `duration: 200`
- `duration: 380`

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
[Use the reproduction skill](../skills/fx-81e6cce83a7e/SKILL.md).
