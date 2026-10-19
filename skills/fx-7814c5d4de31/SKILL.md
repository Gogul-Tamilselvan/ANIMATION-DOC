---
name: fx-7814c5d4de31
description: "Recreate .p acts visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .p acts visual treatment

Use the [implementation guide](../../documentation/fx-7814c5d4de31.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 735–738; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.p-acts`.

- background: linear-gradient(180deg, rgba(243,235,221,0) 0%, var(--s-ivory) 26%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-7814c5d4de31/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
