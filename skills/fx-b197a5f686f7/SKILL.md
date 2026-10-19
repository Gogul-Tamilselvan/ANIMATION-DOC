---
name: fx-b197a5f686f7
description: "Recreate .ft-col a::after interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ft-col a::after interaction

Use the [implementation guide](../../documentation/fx-b197a5f686f7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 3300–3313; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ft-col a::after`.

- .ft-col a::after { content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -3px;
  height: 1px;
  background: #d3382b;
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 0.4s var(--ease-cine); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b197a5f686f7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
