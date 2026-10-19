---
name: fx-1e40b7db5961
description: "Recreate .header interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .header interaction

Use the [implementation guide](../../documentation/fx-1e40b7db5961.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 181–199; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.header`.

- .header { position: fixed;
  z-index: 30;
  top: 0;
  left: 0;
  width: 100%;
  height: 106px;
  display: grid;
  grid-template-columns: 1fr 140px 1fr;
  align-items: start;
  color: var(--cream);
  background: transparent;
  text-shadow: 0 1px 12px #35201565;
  transition:
    background 0.5s,
    height 0.5s,
    box-shadow 0.5s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-1e40b7db5961/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
