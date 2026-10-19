---
name: fx-bc43dc7b159f
description: "Recreate .ending title visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ending title visual treatment

Use the [implementation guide](../../documentation/fx-bc43dc7b159f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/ending.css) around lines 66–96; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.ending-title`.

- text-transform: uppercase;
- background: linear-gradient(180deg,
- -webkit-background-clip: text;
- background-clip: text;
- filter:
- drop-shadow(0 1px 1px rgba(255, 255, 250, 0.25))
- drop-shadow(0 3px 26px rgba(10, 12, 18, 0.85))
- drop-shadow(0 0 60px rgba(174, 190, 212, 0.2));
- opacity: 0;
- will-change: opacity, transform, filter;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-bc43dc7b159f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
