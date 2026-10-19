---
name: fx-fb9ce2b115f7
description: "Recreate main · voyage Scene from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · voyage Scene

Use the [implementation guide](../../documentation/fx-fb9ce2b115f7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 441–494; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `img`.

- gsap.set(card, { width: (w * W) / 100, xPercent: -50, yPercent: -50, x: (x * W) / 100, y: (y * H) / 100, z: START, opacity: 0 });
- return { card, z: gsap.quickSetter(card, 'z', 'px'), o: gsap.quickSetter(card, 'opacity'), shown: false };
- trigger: sec, start: () => `top bottom+=${vh() * 2}`, once: true,
- defaults: { ease: 'none' },
- trigger: sec, start: 'top top', end: '+=520%', pin: true, scrub: 1,
- tl.to(state, { p: 1, duration: 1, onUpdate: () => render(state.p) }, 0)
- .to('.voyage__intro', { opacity: 0, scale: 0.94, duration: 0.07 }, 0.91);
- const lines = SplitText.create('.voyage__title', { type: 'lines', mask: 'lines' }).lines;
- gsap.from(lines, {
- yPercent: 110, stagger: 0.1, ease: 'power3.out',
- scrollTrigger: { trigger: sec, start: 'top 75%', end: 'top 10%', scrub: 0.8 },
- gsap.from('.voyage__kicker, .voyage__sub', {
- opacity: 0, y: 18, stagger: 0.12, ease: 'power2.out',
- scrollTrigger: { trigger: sec, start: 'top 70%', end: 'top 15%', scrub: 0.8 },

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-fb9ce2b115f7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
