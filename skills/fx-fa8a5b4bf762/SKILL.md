---
name: fx-fa8a5b4bf762
description: "Recreate Prophecy dust and energy title from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Prophecy dust and energy title

Use the [implementation guide](../../documentation/fx-fa8a5b4bf762.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/prophecy/Prophecy.tsx) around lines 75–85; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.prophecy-title`.

- Random-order .36 total character stagger resolves x/y/scale, flare sweeps -120→120 with yoyo, energy sweep lights then random letters disperse into blur and 1.08 scale.
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.42, stagger: { amount: 0.36, from: "random" } }, 0.05);
- tl.fromTo(flare, { xPercent: -120, autoAlpha: 0 }, { xPercent: 120, autoAlpha: 0.85, ease: "sine.inOut", duration: 0.4, yoyo: true, repeat: 1 }, 0.22);
- tl.to(sweep, { autoAlpha: 1, duration: 0.2 }, 0.4);
- tl.to(chars, { autoAlpha: 0, filter: "blur(12px)", scale: 1.08, ease: "power2.in", duration: 0.26, stagger: { amount: 0.14, from: "random" } }, 0.72);
- tl.to([flare, sweep], { autoAlpha: 0, duration: 0.2 }, 0.76);

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-fa8a5b4bf762/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
