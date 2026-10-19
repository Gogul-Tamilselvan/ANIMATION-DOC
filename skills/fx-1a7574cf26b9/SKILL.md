---
name: fx-1a7574cf26b9
description: "Recreate Prophecy thunder and smoke title from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Prophecy thunder and smoke title

Use the [implementation guide](../../documentation/fx-1a7574cf26b9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/prophecy/Prophecy.tsx) around lines 86–111; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `.prophecy-title`.

- Expanding .9-opacity smoke scales 1.3→1.55; letters arrive with .22 stagger after thunder, text pushes 1.05, long hold then 16px blur exit; separate impact shake accompanies the beat.
- tl.to(smoke, { autoAlpha: 0.9, scale: 1.3, ease: "power1.out", duration: 0.4 }, 0.02);
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, ease: "power2.out", duration: 0.45, stagger: { amount: 0.22 } }, 0.14);
- tl.to(text, { scale: 1.05, ease: "none", duration: 0.7 }, 0.14);
- tl.to(smoke, { autoAlpha: 0.3, scale: 1.55, ease: "none", duration: 0.45 }, 0.42);
- tl.to(chars, { autoAlpha: 0, filter: "blur(16px)", ease: "power2.in", duration: 0.2 }, 0.9);
- tl.to(smoke, { autoAlpha: 0, duration: 0.18 }, 0.92);
- tl.to(el, { x: rand(-amp, amp), y: rand(-amp, amp), rotation: rand(-amp, amp) * 0.04, duration: 0.05, ease: "none" });
- tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.35, ease: "power2.out" });

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-1a7574cf26b9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
