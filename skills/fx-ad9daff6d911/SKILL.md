---
name: fx-ad9daff6d911
description: "Recreate .mega-cola interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega-col>a interaction

Use the [implementation guide](../../documentation/fx-ad9daff6d911.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 128–129; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.mega-col>a`.

- .mega-col>a { display: flex; gap: 12px; align-items: center; padding: 8px 10px; border-radius: 14px; transition: background .2s, transform .35s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ad9daff6d911/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
