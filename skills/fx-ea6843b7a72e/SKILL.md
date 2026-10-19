---
name: fx-ea6843b7a72e
description: "Recreate Answer-origin circular takeover from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Answer-origin circular takeover

Use the [implementation guide](../../documentation/fx-ea6843b7a72e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 1534–1606; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#after`.

- Selecting an answer opens a circle from the clicked button to the viewport diagonal over 1.7s expo.inOut; answer image zoom 1.2→1 settles over 2.6s, followed by blurred character stagger and ticket rise.
- gsap.fromTo($$('.c', afterBig), { autoAlpha: 0, yPercent: 30, filter: 'blur(12px)' }, { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: D(1.8), ease: 'expo.out', stagger: RM ? 0 : 0.06, clearProps: 'filter' });
- gsap.fromTo($$('.wi', afterLine), { yPercent: 118 }, { yPercent: 0, duration: D(1.4), ease: 'expo.out', stagger: RM ? 0 : 0.04, delay: 0.35 });
- gsap.fromTo('#ticket', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: D(1.4), ease: 'expo.out', delay: 0.7 });
- gsap.fromTo('#afterBack', { autoAlpha: 0 }, { autoAlpha: 1, duration: D(1), delay: 1.2 });
- const R = Math.hypot(Math.max(cx, vp.w - cx), Math.max(cy, vp.h - cy)) + 20;
- gsap.to(afterEl, { clipPath: `circle(${R}px at ${cx}px ${cy}px)`, duration: D(1.7), ease: 'expo.inOut', delay: 0.25, onComplete: () => gsap.set(afterEl, { clipPath: 'none' }) });
- gsap.fromTo(PE.s, { zoom: 1.2 }, { zoom: 1, duration: D(2.6), ease: 'expo.out', delay: 0.25 });
- gsap.to(afterEl, { autoAlpha: 0, duration: D(0.7), ease: 'power2.inOut', onComplete: () => { if (!state.answered) afterOn(false); } });
- $('#markLink').addEventListener('click', (e) => { e.preventDefault(); if (state.unlocked && !busy) lenis.scrollTo(0, { duration: 2.4 }); });

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-ea6843b7a72e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
