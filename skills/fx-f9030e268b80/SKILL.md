---
name: fx-f9030e268b80
description: "Recreate Three-door about detail panels from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Three-door about detail panels

Use the [implementation guide](../../documentation/fx-f9030e268b80.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/script.js) around lines 590–650; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click according to scene. Target: `.p3`.

- Selectable about doors open a detail overlay with next-frame is-open class; reduced-motion path retains controls.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-f9030e268b80/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
