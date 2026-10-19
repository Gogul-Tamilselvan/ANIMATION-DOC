---
name: fx-8aa9063c7601
description: "Recreate Project depth tilt and roaming sheen from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Project depth tilt and roaming sheen

Use the [implementation guide](../../documentation/fx-8aa9063c7601.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/interactions.js) around lines 85–113; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `.project-visual`.

- Pointer normalized to each project surface writes --tilt-x/y and glow-x/y inside one rAF; leave/cancel resets and CSS transitions from fast active to slow recovery.

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-8aa9063c7601/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
