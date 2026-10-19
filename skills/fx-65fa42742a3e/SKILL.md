---
name: fx-65fa42742a3e
description: "Recreate .mood-picker button interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mood-picker button interaction

Use the [implementation guide](../../documentation/fx-65fa42742a3e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 416–429; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.mood-picker button`.

- .mood-picker button { display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px 7px 7px;
  border-radius: 100px;
  border: 1px solid currentColor;
  font-size: 13px;
  opacity: 0.55;
  transition:
    opacity 0.3s,
    background 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-65fa42742a3e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
