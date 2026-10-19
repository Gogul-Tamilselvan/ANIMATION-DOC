---
name: fx-7bc65eba2c59
description: "Recreate site header · backdrop-blur-2xl from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# site header · backdrop-blur-2xl

Use the [implementation guide](../../documentation/fx-7bc65eba2c59.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/layout/site-header.tsx) around lines 183–183; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="absolute inset-0 bg-abyss/85 backdrop-blur-2xl"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-7bc65eba2c59/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
