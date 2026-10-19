---
name: fx-110bd444eb67
description: "Recreate Elastic directional ring and labeled cursor from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Elastic directional ring and labeled cursor

Use the [implementation guide](../../documentation/fx-110bd444eb67.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 172–232; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.product-gallery`.

- Ring stretches by movement direction up to.38 with counterrotation; independent dot/label damping switches VIEW,ZOOM,CLOSE,DRAG/loupe modes.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-110bd444eb67/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
