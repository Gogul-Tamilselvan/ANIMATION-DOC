---
name: fx-14c879794e7b
description: "Recreate main · bounty Scene from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · bounty Scene

Use the [implementation guide](../../documentation/fx-14c879794e7b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 243–293; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- defaults: { ease: 'none' },
- trigger: sec, start: 'top top', end: '+=220%', pin: true, scrub: 0.8,
- tl.from('.wanted__title', { yPercent: 40, opacity: 0, duration: 0.16, ease: 'power2.out' }, 0)
- .from('.poster', { y: () => vh() * 0.55, rotation: i => (i ? 7 : -7), opacity: 0, duration: 0.28, stagger: 0.06, ease: 'power3.out' }, 0.04)
- .to(state, {
- first: values[0], duration: 0.2, ease: 'power2.out',
- .to(state, {
- step: last, duration: 0.52,
- .fromTo('.bounty-line__fill', { scaleX: 0 }, { scaleX: 1, duration: 0.52 }, 0.36)
- .to({}, { duration: 0.12 });
- const float = gsap.to(bodies, { y: -10, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.8 });
- const rx = bodies.map(b => gsap.quickTo(b, 'rotationX', { duration: 0.9, ease: 'power3.out' }));
- const ry = bodies.map(b => gsap.quickTo(b, 'rotationY', { duration: 0.9, ease: 'power3.out' }));

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-14c879794e7b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
