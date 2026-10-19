---
name: fx-84190524b393
description: "Recreate .moments-arrows .icon-button interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .moments-arrows .icon-button interaction

Use the [implementation guide](../../documentation/fx-84190524b393.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 570–579; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.moments-arrows .icon-button`.

- .moments-arrows .icon-button { width: 54px;
  height: 54px;
  border: 1px solid #faf1df55;
  border-radius: 50%;
  transition:
    background 0.3s,
    color 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-84190524b393/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
