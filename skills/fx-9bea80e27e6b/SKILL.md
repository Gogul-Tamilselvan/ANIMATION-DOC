---
name: fx-9bea80e27e6b
description: "Recreate .cursor interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cursor interaction

Use the [implementation guide](../../documentation/fx-9bea80e27e6b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 156–178; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.cursor`.

- .cursor { position: fixed;
  left: 0;
  top: 0;
  z-index: 300;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 50%;
  background: #f6e4cc;
  mix-blend-mode: difference;
  pointer-events: none;
  display: none;
  place-items: center;
  transition:
    width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    height 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    margin 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9bea80e27e6b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
