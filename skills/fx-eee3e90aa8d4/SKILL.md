---
name: fx-eee3e90aa8d4
description: "Recreate .gallery item button:hover .gallery open,.gallery item button:focus visible .gallery open state interaction from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gallery item button:hover .gallery open,.gallery item button:focus visible .gallery open state interaction

Use the [implementation guide](../../documentation/fx-eee3e90aa8d4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/globals.css) around lines 14–14; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gallery-item button:hover .gallery-open,.gallery-item button:focus-visible .gallery-open`.

- opacity:1
- transform:none

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-eee3e90aa8d4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
