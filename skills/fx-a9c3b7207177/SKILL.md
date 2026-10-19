---
name: fx-a9c3b7207177
description: "Recreate fadeInDown reusable motion variant from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# fadeInDown reusable motion variant

Use the [implementation guide](../../documentation/fx-a9c3b7207177.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/lib/motion.ts) around lines 59–119; the excerpt alone may depend on its surrounding state.

Trigger: Variant state change. 

- Shared variant preserves exact initial/visible properties and luxury/expo easing.

Keep the original Framer Motion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/reusable-motion-primitives/fx-a9c3b7207177/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
