---
name: fx-6b1d65983169
description: "Recreate main · intro from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · intro

Use the [implementation guide](../../documentation/fx-6b1d65983169.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 156–191; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.set(film, { clipPath: `circle(${r}px at 50% 50%)` });
- const lines = SplitText.create(copy, { type: 'lines', mask: 'lines' }).lines;
- gsap.set(film, { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
- tl.to('.loader__count, .loader__mark', { opacity: 0, duration: 0.4, ease: 'power1.out' })
- .to(sun, { opacity: 0, duration: 0.8, ease: 'power1.inOut' })
- .fromTo(film, { clipPath: `circle(${r}px at 50% 50%)` }, { clipPath: `circle(${Math.hypot(vw(), vh()) / 2 + 4}px at 50% 50%)`, duration: 2, ease: 'expo.inOut' }, '+=0.1')
- .fromTo(hero, { scale: 1.4 }, { scale: 1.06, duration: 2.6, ease: 'expo.out' }, '<')
- .fromTo('.prologue .burn', { opacity: 0, xPercent: -14 }, { opacity: 0.9, xPercent: 0, duration: 0.7, ease: 'power2.out' }, '<+0.55')
- .to('.prologue .burn', { opacity: 0, xPercent: 12, duration: 1.2, ease: 'power2.inOut' })
- .fromTo('.prologue .letterbox i', { scaleY: 0 }, { scaleY: 1, duration: 1.1, ease: 'power3.out' }, '<-0.5')
- .fromTo(hud, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '<')
- // the copy (and the shadow pool behind it) only appears once the film has opened
- .fromTo(copy, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: 'power1.out' }, '<+0.15')
- .to(lines, { yPercent: 0, duration: 1.3, stagger: 0.1, ease: 'power4.out' }, '<')
- .to('.scroll-cue', { opacity: 1, duration: 0.8 }, '<+0.7');

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-6b1d65983169/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
