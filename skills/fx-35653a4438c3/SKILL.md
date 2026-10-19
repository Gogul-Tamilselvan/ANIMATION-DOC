---
name: fx-35653a4438c3
description: "Recreate Hero staged masked typography from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero staged masked typography

Use the [implementation guide](../../documentation/fx-35653a4438c3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/sections/Hero.tsx) around lines 36–96; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / viewport / scroll according to component. 

- Stagger 0.14 with delayChildren 0.3; headline y 100% to zero in 1.1s expoOut; support copy 0.9s.

Keep the original React / Framer Motion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-35653a4438c3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
