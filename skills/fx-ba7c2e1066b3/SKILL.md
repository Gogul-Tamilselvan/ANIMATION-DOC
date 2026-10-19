---
name: fx-ba7c2e1066b3
description: "Recreate Masked spectacle lens glint from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Masked spectacle lens glint

Use the [implementation guide](../../documentation/fx-ba7c2e1066b3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Hero.tsx) around lines 63–85; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-hero=`.

- Masked lens streaks traverse -130 to 130 xPercent over .9s power3.inOut and fade over .25s at .72s; repeats every few seconds only while hero is on screen.
- tl.fromTo(streaks, { xPercent: -130, opacity: 0 }, { xPercent: 130, opacity: 1, duration: 0.9, ease: 'power3.inOut' })
- tl.to(streaks, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0.72)

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-ba7c2e1066b3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
