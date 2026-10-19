---
name: fx-985f504ee4d7
description: "Recreate .hdr nav a.is active::after, .hdr nav a:hover::after state interaction from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hdr nav a.is active::after, .hdr nav a:hover::after state interaction

Use the [implementation guide](../../documentation/fx-985f504ee4d7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/app.css) around lines 204–205; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.hdr__nav a.is-active::after,
.hdr__nav a:hover::after`.

- transform: scale(1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-985f504ee4d7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
