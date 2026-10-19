---
name: fx-a81fe38027f7
description: "Recreate Prophecy emerge-from-dark title from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Prophecy emerge-from-dark title

Use the [implementation guide](../../documentation/fx-a81fe38027f7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/prophecy/Prophecy.tsx) around lines 48–65; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.prophecy-title`.

- Soft volumetric light grows to .85, characters resolve blur/y/scale with .32 total stagger, title slowly pushes to 1.06, and characters exit upward into 14px blur.
- tl.to(vlight, { autoAlpha: 0.85, scale: 1.1, ease: "power2.out", duration: 0.25 }, 0);
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", yPercent: 0, scale: 1, ease: "power2.out", duration: 0.4, stagger: { amount: 0.32 } }, 0.05);
- tl.to(text, { scale: 1.06, ease: "none", duration: 0.62 }, 0.05);
- tl.to(vlight, { autoAlpha: 0.3, duration: 0.3 }, 0.4);
- tl.to(chars, { autoAlpha: 0, filter: "blur(14px)", yPercent: -28, ease: "power2.in", duration: 0.28, stagger: { amount: 0.12 } }, 0.72);
- tl.to(vlight, { autoAlpha: 0, duration: 0.2 }, 0.76);

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-a81fe38027f7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
