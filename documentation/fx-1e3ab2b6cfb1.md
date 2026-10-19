# main · draw Paths

ID: fx-1e3ab2b6cfb1

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
main · draw Paths. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[Mahira-main/js/main.js:1150](../source-references/Mahira-main/js/main.js) (through line 1338). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
2. tl.to(paths, { strokeDashoffset: 0, duration: dur || 0.9, ease: 'power1.inOut', stagger: stag || 0 }, at);
3. var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
4. gsap.set([eyebrowTxt, h2, sub], { y: 24, opacity: 0 });
5. tl.to(bg, { scale: 1, duration: 1.9, ease: 'power2.out' }, 0)
6. .to(eyebrowTxt, { y: 0, opacity: 1, duration: 0.8 }, 0.15)
7. .to(eyebrowBits, { scaleX: 1, duration: 0.9, ease: 'luxIO' }, 0.25)
8. .to(h2, { y: 0, opacity: 1, duration: 0.9 }, 0.32)
9. .to(sub, { y: 0, opacity: 1, duration: 0.9 }, 0.46);
10. gsap.fromTo(bg, { yPercent: -2.2 }, {
11. yPercent: 2.2, ease: 'none',
12. scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
13. gsap.set(card, { y: 54, opacity: 0, clipPath: 'inset(12% 0% 0% 0% round 16px)' });
14. gsap.set(bits, { y: 18, opacity: 0 });
15. tl.to(card, { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.2 }, at)
16. .to($(':scope > img', card), { scale: 1, duration: 1.8, ease: 'power2.out' }, at + 0.05)
17. .to(bits, { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 }, at + 0.42);
18. var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 70%' }, defaults: { ease: 'luxOut' } });
19. gsap.set(card, { y: 96, opacity: 0, scale: 1.02 });
20. gsap.set(cap, { y: 20, opacity: 0 });
21. tl.to(card, { y: 0, opacity: 1, scale: 1, duration: 1.3 }, at)
22. .to($(':scope > img', card), { scale: 1, yPercent: 0, duration: 1.9, ease: 'power2.out' }, at + 0.05)
23. .to(cap, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 }, at + 0.5);
24. gsap.set(nav, { opacity: 0, y: 30 });
25. tl.to(nav, { opacity: 1, y: 0, duration: 0.95 }, 1.25);
26. tl.to(bg, { scale: 1, duration: 2.0, ease: 'power2.out' }, 0);
27. gsap.fromTo(bg, { yPercent: -2.5 }, {
28. yPercent: 2.5, ease: 'none',
29. scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
30. var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
31. gsap.set(head, { y: 26, opacity: 0 });
32. gsap.set(lede, { y: 24, opacity: 0 });
33. gsap.set(panels, { y: 90, opacity: 0 });
34. gsap.set(all, { y: 22, opacity: 0 });
35. gsap.set(rails, { opacity: 0 });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-1e3ab2b6cfb1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-1e3ab2b6cfb1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    function drawPaths(tl, paths, at, dur, stag) {
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      tl.to(paths, { strokeDashoffset: 0, duration: dur || 0.9, ease: 'power1.inOut', stagger: stag || 0 }, at);
    }

    /* S02 · EXPLORE — the scene breathes in, photographs are revealed */
    (function () {
      var sec = $('#explore'); if (!sec) return;
      var bg = $('.x-bg', sec);
      var eyebrowBits = $$('.x-eyebrow i', sec);
      var eyebrowTxt = $('.x-eyebrow span', sec);
      var h2 = $('.x-head h2', sec), sub = $('.x-sub', sec);
      var cards = $$('.x-card', sec);
      var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
      gsap.set(bg, { scale: 1.06 });   // the room is always present, it only settles
      gsap.set(eyebrowBits, { scaleX: 0 });
      gsap.set([eyebrowTxt, h2, sub], { y: 24, opacity: 0 });
      tl.to(bg, { scale: 1, duration: 1.9, ease: 'power2.out' }, 0)
        .to(eyebrowTxt, { y: 0, opacity: 1, duration: 0.8 }, 0.15)
        .to(eyebrowBits, { scaleX: 1, duration: 0.9, ease: 'luxIO' }, 0.25)
        .to(h2, { y: 0, opacity: 1, duration: 0.9 }, 0.32)
        .to(sub, { y: 0, opacity: 1, duration: 0.9 }, 0.46);
      gsap.fromTo(bg, { yPercent: -2.2 }, {
        yPercent: 2.2, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      });
      cards.forEach(function (card, i) {
        var at = 0.5 + i * 0.2;
        var r = 'clamp(8px, 1cqw, 17px)';
        gsap.set(card, { y: 54, opacity: 0, clipPath: 'inset(12% 0% 0% 0% round 16px)' });
        gsap.set($(':scope > img', card), { scale: 1.08 });
        var bits = $$('.x-copy > *', card);
        gsap.set(bits, { y: 18, opacity: 0 });
        tl.to(card, { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.2 }, at)
          .to($(':scope > img', card), { scale: 1, duration: 1.8, ease: 'power2.out' }, at + 0.05)
          .to(bits, { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 }, at + 0.42);
      });
    })();
    /* S03 · WOMEN — the campaign rises, bottom to top, like a reveal on set */
    (function () {
      var sec = $('#women-new'); if (!sec) return;
      var cards = $$('.w-card', sec), nav = $('.w-nav', sec), bg = $('.w-bg img', sec);
      var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 70%' }, defaults: { ease: 'luxOut' } });
      headIn(tl, sec, 0);
      railsIn(tl, sec, 0.45);
      cards.forEach(function (card, i) {
        var at = 0.34 + i * 0.18;
        gsap.set(card, { y: 96, opacity: 0, scale: 1.02 });
        gsap.set($(':scope > img', card), { scale: 1.09, yPercent: 3 });
        var cap = $$('.w-caption > *', card);
        gsap.set(cap, { y: 20, opacity: 0 });
        tl.to(card, { y: 0, opacity: 1, scale: 1, duration: 1.3 }, at)
          .to($(':scope > img', card), { scale: 1, yPercent: 0, duration: 1.9, ease: 'power2.out' }, at + 0.05)
          .to(cap, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 }, at + 0.5);
      });
      gsap.set(nav, { opacity: 0, y: 30 });
      tl.to(nav, { opacity: 1, y: 0, duration: 0.95 }, 1.25);
      /* the room settles in — never fades out, only breathes */
      gsap.set(bg, { scale: 1.07 });
      tl.to(bg, { scale: 1, duration: 2.0, ease: 'power2.out' }, 0);
      gsap.fromTo(bg, { yPercent: -2.5 }, {
        yPercent: 2.5, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      });
    })();

    /* S04 · KALAKAARI — the room settles, then the panels rise */
    (function () {
      var sec = $('#kalakaari'); if (!sec) return;
      var room = $('.k-room img', sec);
      var head = $$('.k-head > *', sec);
      var lede = $$('.k-lede > *', sec);
      var panels = $$('.k-panel', sec);
      var all = $('.k-all', sec);
      var rails = $$('.k-rail, .k-corner', sec);
      var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
      gsap.set(room, { scale: 1.06 });
      gsap.set(head, { y: 26, opacity: 0 });
      gsap.set(lede, { y: 24, opacity: 0 });
      gsap.set(panels, { y: 90, opacity: 0 });
      gsap.set(all, { y: 22, opacity: 0 });
      gsap.set(rails, { opacity: 0 });
      tl.to(room, { scale: 1, duration: 2.0, ease: 'power2.out' }, 0)
        .to(head, { y: 0, opacity: 1, duration: 0.85, stagger: 0.09 }, 0.15)
        .to(panels, { y: 0, opacity: 1, duration: 1.15, ease: 'luxIO', stagger: 0.14 }, 0.5)
        .to(lede, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 0.75)
        .to(rails, { opacity: 1, duration: 1.0, ease: 'sine.out', stagger: 0.08 }, 0.9)
        .to(all, { y: 0, opacity: 1, duration: 0.8 }, 1.35);
      gsap.fromTo(room, { yPercent: -2.2 }, {
        yPercent: 2.2, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      });
    })();
    /* S05 · BEST SELLERS — the room settles, the cards rise in sequence */
    (function () {
      var sec = $('#best'); if (!sec) return;
      var room = $('.b-room img', sec);
      var head = $$('.b-head > *', sec);
      var cards = [$('.b-c1', sec), $('.b-c2', sec), $('.b-c3', sec), $('.b-c4', sec)].filter(Boolean);
      var all = $('.b-all', sec);
      var marks = $$('.b-rail, .b-corner', sec);
      var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%' }, defaults: { ease: 'luxOut' } });
      gsap.set(room, { scale: 1.06 });
      gsap.set(head, { y: 26, opacity: 0 });
      gsap.set(cards, { y: 92, opacity: 0 });
      gsap.set(all, { y: 22, opacity: 0 });
      gsap.set(marks, { opacity: 0 });
      tl.to(room, { scale: 1, duration: 2.0, ease: 'power2.out' }, 0)
        .to(head, { y: 0, opacity: 1, duration: 0.85, stagger: 0.09 }, 0.15)
        .to(cards, { y: 0, opacity: 1, duration: 1.15, ease: 'luxIO', stagger: 0.13 }, 0.5)
        .to(marks, { opacity: 1, duration: 1.0, ease: 'sine.out', stagger: 0.08 }, 0.95)
        .to(all, { y: 0, opacity: 1, duration: 0.8 }, 1.4);
      gsap.fromTo(room, { yPercent: -2.2 }, {
        yPercent: 2.2, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      });
    })();
    /* S06 · CRAFT SEAL — icons draw themselves */
    (function () {
      var sec = $('#craft'); if (!sec) return;
      var ornT = $('.c-orna-top', sec), ornB = $('.c-orna-bottom', sec);
      var items = $$('.c-item', sec), seps = $$('.c-sep', sec);
      gsap.set([ornT, ornB], { scaleX: 0 });
      gsap.set(seps, { scaleY: 0 });
      var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 78%' }, defaults: { ease: 'sine.inOut' } });
      tl.to(ornT, { scaleX: 1, duration: 1.0 }, 0);
      items.forEach(function (it, i) {
        var t0 = 0.3 + i * 0.26;
        drawPaths(tl, $$('svg path, svg rect, svg circle', it), t0, 0.9, 0.06);
        var p = $('p', it);
        gsap.set(p, { y: 12, opacity: 0 });
        tl.to(p, { y: 0, opacity: 1, duration: 0.6, ease: 'luxOut' }, t0 + 0.3);
        if (seps[i]) tl.to(seps[i], { scaleY: 1, duration: 0.5 }, t0 + 0.4);
      });
      tl.to(ornB, { scaleX: 1, duration: 1.0 }, 1.5);
    })();

    /* S07 · STORY — the image is revealed left to right */
    (function () {
      var sec = $('#storyEd'); if (!sec) return;
      var mask = $('.se-mask', sec), img = $('.se-mask img', sec), frame = $('.se-frame', sec);
      var bits = $$('.se-copy > *', sec);
      gsap.set(mask, { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set(img, { x: -44, scale: 1.05 });
      gsap.set(frame, { opacity: 0 });
      gsap.set(bits, { y: 28, opacity: 0 });
      var tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 68%' }, defaults: { ease: 'luxIO' } });
      tl.to(mask, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35 }, 0)
        .to(img, { x: 0, scale: 1, duration: 1.9, ease: 'power2.out' }, 0.05)
        .to(frame, { opacity: 1, duration: 1.0, ease: 'sine.inOut' }, 0.9)
        .to(bits, { y: 0, opacity: 1, duration: 0.85, ease: 'luxOut', stagger: 0.11 }, 0.45);
      gsap.fromTo(img, { yPercent: -3.5 }, {
        yPercent: 3.5, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      });
    })();

    /* FOOTER — the closing statement */
    (function () {
      var f = $('#footer'); if (!f) return;
      var st = $$('.f-statement > *', f);
      gsap.set(st, { y: 24, opacity: 0 });
      gsap.timeline({ scrollTrigger: { trigger: $('.f-statement', f), start: 'top 82%' } })
        .to(st, { y: 0, opacity: 1, duration: 0.9, ease: 'luxOut', stagger: 0.12 });
      var cols = $$('.f-main > *', f);
      gsap.set(cols, { y: 34, opacity: 0 });
      gsap.timeline({ scrollTrigger: { trigger: $('.f-main', f), start: 'top 84%' } })
        .to(cols, { y: 0, opacity: 1, duration: 0.95, ease: 'luxOut', stagger: 0.1 });
      var orn = $('.f-orna', f), bottom = $('.f-bottom', f);
      gsap.set(orn, { scaleX: 0 });
      gsap.set(bottom, { opacity: 0 });
      gsap.timeline({ scrollTrigger: { trigger: bottom, start: 'top 96%' } })
        .to(orn, { scaleX: 1, duration: 1.1, ease: 'sine.inOut' }, 0)
        .to(bottom, { opacity: 1, duration: 0.9 }, 0.3);
    })();

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  })();

  /* ============================================================
     MOBILE INTERACTION — swipe rows, scroll-linked detail, touch
     ============================================================ */
  (function () {
    /* mark the card nearest the row's start so it reads as active,
       and dim its neighbours only while a swipe is in progress */
    [['.w-track', '.w-card'], ['.k-panels', '.k-panel'], ['.b-cards', '.b-card']].forEach(function (pair) {
      var row = $(pair[0]); if (!row) return;
      var items = $$(pair[1], row); if (!items.length) return;
      var idle = 0;
```

## Customization
- `duration: dur || 0.9`
- `ease: 'power1.inOut'`
- `stagger: stag || 0 `
- `ease: 'luxOut' `
- `duration: 1.9`
- `ease: 'power2.out' `
- `duration: 0.8 `
- `duration: 0.9`
- `ease: 'luxIO' `
- `duration: 0.9 `
- `duration: 0.9 `
- `ease: 'none'`
- `scrub: 0.7 `
- `duration: 1.2 `
- `duration: 1.8`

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
[Use the reproduction skill](../skills/fx-1e3ab2b6cfb1/SKILL.md).
