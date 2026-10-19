---
name: fx-d222fc0905f4
description: "Recreate Prophecy lightning title from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Prophecy lightning title

Use the [implementation guide](../../documentation/fx-d222fc0905f4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/prophecy/Prophecy.tsx) around lines 66–74; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.prophecy-title`.

- Characters resolve in .14s with .07 total stagger; fog rolls 12 xPercent behind a 1.03 camera text push, then letters exit with 10px blur.
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, ease: "power1.out", duration: 0.14, stagger: { amount: 0.07 } }, 0.05);
- tl.to(fog, { autoAlpha: 0.85, xPercent: 12, ease: "power1.out", duration: 0.5 }, 0.06);
- tl.to(text, { scale: 1.03, ease: "none", duration: 0.6 }, 0.06);
- tl.to(chars, { autoAlpha: 0, filter: "blur(10px)", yPercent: -16, ease: "power2.in", duration: 0.24, stagger: { amount: 0.1 } }, 0.72);
- tl.to(fog, { autoAlpha: 0, duration: 0.22 }, 0.76);

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-d222fc0905f4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
