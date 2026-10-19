---
name: fx-926cb14302ec
description: "Recreate .journal-picture img interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .journal-picture img interaction

Use the [implementation guide](../../documentation/fx-926cb14302ec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 936–942; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.journal-picture img`.

- .journal-picture img { width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.3s cubic-bezier(0.2, 0.7, 0.2, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-926cb14302ec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
