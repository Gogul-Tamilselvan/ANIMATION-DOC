---
name: fx-baf8c3557a56
description: "Recreate .pill interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pill interaction

Use the [implementation guide](../../documentation/fx-baf8c3557a56.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 352–368; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.pill`.

- .pill { border: 1px solid currentColor;
  border-radius: 100px;
  min-height: 55px;
  display: inline-flex;
  gap: 28px;
  align-items: center;
  justify-content: space-between;
  padding: 0 6px 0 25px;
  font-size: 16px;
  transition:
    background 0.35s,
    color 0.35s,
    border-color 0.35s;
  line-height: 1.2; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-baf8c3557a56/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
