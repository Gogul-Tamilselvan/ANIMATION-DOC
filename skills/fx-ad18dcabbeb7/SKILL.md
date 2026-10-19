---
name: fx-ad18dcabbeb7
description: "Recreate .hero heading visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero heading visual treatment

Use the [implementation guide](../../documentation/fx-ad18dcabbeb7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/hero.css) around lines 96–112; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hero-heading`.

- background: linear-gradient(180deg, #f4efe2 12%, var(--parchment) 46%, #b99f6b 88%);
- -webkit-background-clip: text;
- background-clip: text;
- text-shadow: 0 0 60px rgba(201, 163, 95, 0.16);
- opacity: 0;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-ad18dcabbeb7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
