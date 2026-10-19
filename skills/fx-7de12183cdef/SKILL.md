---
name: fx-7de12183cdef
description: "Recreate main · epilogue Scene from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · epilogue Scene

Use the [implementation guide](../../documentation/fx-7de12183cdef.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 594–628; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const lines = SplitText.create('.epilogue__line', { type: 'lines', mask: 'lines' }).lines;
- gsap.from(lines, {
- yPercent: 110, stagger: 0.12, ease: 'power3.out',
- scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top 15%', scrub: 0.8 },
- defaults: { ease: 'none' },
- trigger: sec, start: 'top top', end: '+=280%', pin: true, scrub: 0.8,
- tl.to({}, { duration: 0.1 })
- .fromTo(film, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'power3.inOut' })
- .fromTo(video, { scale: 1.3 }, { scale: 1.02, duration: 0.5, ease: 'power2.out' }, '<')
- .fromTo('.epilogue .letterbox i', { scaleY: 0 }, { scaleY: 1, duration: 0.14, ease: 'power2.out' }, '-=0.08')
- .fromTo(mark, { opacity: 0, letterSpacing: '0.62em' }, { opacity: 1, letterSpacing: '0.3em', duration: 0.2, ease: 'power2.out' }, '<')
- .to(mark, { opacity: 0, duration: 0.08 }, '+=0.1')
- .to(video, { filter: 'brightness(0.38) saturate(0.7)', duration: 0.1 }, '<')
- .fromTo(tbc, { opacity: 0, scale: 1.8, rotation: -7 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.1, ease: 'back.out(2.4)' }, '<+0.03')
- .to(stage, { keyframes: { x: [0, -16, 12, -8, 5, 0], y: [0, 6, -5, 3, -1, 0] }, duration: 0.07 }, '>-0.015')
- .to({}, { duration: 0.14 });

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-7de12183cdef/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
