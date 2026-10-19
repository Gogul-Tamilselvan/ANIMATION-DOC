---
name: fx-84967803e0f2
description: "Recreate .product-modal-picture  img interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .product-modal-picture > img interaction

Use the [implementation guide](../../documentation/fx-84967803e0f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 679–685; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.product-modal-picture > img`.

- .product-modal-picture > img { transition:
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
    scale 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  transform-origin: var(--zx, 50%) var(--zy, 50%); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-84967803e0f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
