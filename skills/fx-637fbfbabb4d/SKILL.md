---
name: fx-637fbfbabb4d
description: "Recreate .hero shaft animation from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero shaft animation

Use the [implementation guide](../../documentation/fx-637fbfbabb4d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/hero.css) around lines 33–48; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.hero-shaft`.

- background: linear-gradient(to bottom,
- filter: blur(26px);
- transform: skewX(-9deg);
- mix-blend-mode: screen;
- animation: shaft-breathe 11s ease-in-out infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-637fbfbabb4d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
