---
name: fx-efc503703121
description: "Recreate .jon moment title visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .jon moment title visual treatment

Use the [implementation guide](../../documentation/fx-efc503703121.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/jon.css) around lines 123–137; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.jon-moment-title`.

- background: linear-gradient(180deg, #f0f4f8 18%, var(--frost) 55%, #7e94b4 95%);
- -webkit-background-clip: text;
- background-clip: text;
- filter: drop-shadow(0 2px 26px rgba(4, 8, 14, 0.85));

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-efc503703121/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
