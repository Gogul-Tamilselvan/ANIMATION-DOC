---
name: fx-9f6b6a8f89b6
description: "Recreate .nav-link::after interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav-link::after interaction

Use the [implementation guide](../../documentation/fx-9f6b6a8f89b6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 343–358; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.nav-link::after`.

- .nav-link::after { content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 6px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
  opacity: 0;
  transform: scaleX(0);
  transform-origin: 50% 50%;
  transition: transform 0.45s var(--ease-cine), opacity 0.35s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9f6b6a8f89b6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
