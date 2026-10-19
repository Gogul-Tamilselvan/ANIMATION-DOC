---
name: fx-64d077d3c779
description: "Recreate .notif-close interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .notif-close interaction

Use the [implementation guide](../../documentation/fx-64d077d3c779.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 583–603; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.notif-close`.

- .notif-close { position: absolute;
  top: -12px;
  right: -6px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(96, 88, 84, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.14);
  -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
  color: rgba(255, 255, 255, 0.85);
  opacity: 0.9;
  box-shadow: 0 6px 18px -6px rgba(0, 0, 0, 0.5);
  transition: background-color 0.3s var(--ease-soft), opacity 0.3s var(--ease-soft), transform 0.3s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-64d077d3c779/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
