---
name: fx-18e08017a7ce
description: "Recreate .product-modal-picture interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .product-modal-picture interaction

Use the [implementation guide](../../documentation/fx-18e08017a7ce.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 673–679; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.product-modal-picture`.

- .product-modal-picture { cursor: zoom-in;
  transition: background 0.8s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-18e08017a7ce/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
