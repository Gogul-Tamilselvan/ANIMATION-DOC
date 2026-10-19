---
name: fx-0a31325183ca
description: "Recreate .dany burst visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dany burst visual treatment

Use the [implementation guide](../../documentation/fx-0a31325183ca.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/dany.css) around lines 46–55; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.dany-burst`.

- background: radial-gradient(85% 70% at 50% 88%,
- mix-blend-mode: screen;
- opacity: var(--dany-burst);
- will-change: opacity;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0a31325183ca/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
