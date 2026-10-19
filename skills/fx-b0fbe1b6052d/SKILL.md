---
name: fx-b0fbe1b6052d
description: "Recreate main · prologue Scene from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · prologue Scene

Use the [implementation guide](../../documentation/fx-b0fbe1b6052d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 222–242; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- defaults: { ease: 'none' },
- trigger: sec, start: 'top top', end: '+=240%', pin: true, scrub: 0.8,
- tl.to('.scroll-cue', { opacity: 0, duration: 0.05 }, 0)
- .to('.prologue__intro', { opacity: 0, y: -40, filter: 'blur(8px)', duration: 0.18, ease: 'power1.in' }, 0.04)
- .to('.prologue .letterbox i', { scaleY: 0, duration: 0.2, ease: 'power2.inOut' }, 0.2)
- .fromTo(film, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(18% 27% 38% 27% round 6px)', duration: 0.4, ease: 'power3.inOut' }, 0.24)
- .to(hero, { scale: 1, duration: 0.4, ease: 'power3.inOut' }, 0.24)
- .fromTo('.band', { yPercent: 101, autoAlpha: 1 }, { yPercent: 0, duration: 0.32, ease: 'power3.out' }, 0.52)
- .from('.band__title span', { yPercent: 120, opacity: 0, stagger: 0.07, duration: 0.26, ease: 'power3.out' }, 0.6)
- .from('.band .seal', { scale: 0.6, opacity: 0, rotation: -8, stagger: 0.05, duration: 0.2, ease: 'back.out(2)' }, 0.66)
- .to({}, { duration: 0.12 });

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b0fbe1b6052d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
