---
name: fx-e52501085da2
description: "Recreate main · build Intro from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · build Intro

Use the [implementation guide](../../documentation/fx-e52501085da2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 289–358; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- defaults: { ease: 'power2.inOut' },
- tl.fromTo(brandSvg,
- { opacity: 0, scale: 1.05, transformOrigin: '50% 50%' },
- { opacity: 1, scale: 1, duration: 0.5, ease: 'luxOut' }, 0);
- tl.fromTo(curt.glow, { opacity: 0, scaleX: 0.55 },
- { opacity: 0.42, scaleX: 1.15, duration: 0.85, ease: 'sine.out' }, 0.05);
- tl.set(logoParts.sheen, { opacity: 0.92 }, 0.3)
- .fromTo(logoParts.sweepRect, { attr: { x: -900 } },
- { attr: { x: 1800 }, duration: 0.72, ease: 'sine.inOut' }, 0.3)
- .set(logoParts.sheen, { opacity: 0 }, 1.02);
- .to(brand, { x: 0, y: 0, scale: 1, duration: 0.98, ease: 'luxIO' }, 'travel')
- .to(curt.glow, { opacity: 0.9, scaleX: 0.4, duration: 0.45, ease: 'luxIO' }, 'open')
- .to(curt.left, { xPercent: -112, duration: 1.84, ease: 'drape' }, 'open')
- .to(curt.right, { xPercent: 112, duration: 1.84, ease: 'drape' }, 'open')
- .to(curt.foldsL, { scaleX: 0.62, duration: 1.84, ease: 'drape', stagger: { each: 0.035, from: 'end' }, transformOrigin: '0% 50%' }, 'open')
- .to(curt.foldsR, { scaleX: 0.62, duration: 1.84, ease: 'drape', stagger: { each: 0.035, from: 'start' }, transformOrigin: '100% 50%' }, 'open')
- .to([curt.left, curt.right], { skewY: 0.4, duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 'open+=0.5')
- .to(curt.shL, { xPercent: -560, opacity: 0, duration: 1.84, ease: 'drape' }, 'open')
- .to(curt.shR, { xPercent: 560, opacity: 0, duration: 1.84, ease: 'drape' }, 'open')
- .to(curt.glow, { opacity: 0, scaleX: 3, duration: 1.0, ease: 'sine.out' }, 'open+=0.5')
- .to(imgs[0], { scale: 1, duration: 2.3, ease: 'power2.out' }, 'open+=0.35')

Keep the original GSAP / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-e52501085da2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
