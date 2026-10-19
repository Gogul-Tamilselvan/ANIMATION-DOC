---
name: fx-9da3ad7aae29
description: "Recreate .sc-pill interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sc-pill interaction

Use the [implementation guide](../../documentation/fx-9da3ad7aae29.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section4.css) around lines 225–235; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.sc-pill`.

- .sc-pill { position: relative;
  height: var(--card-h);
  border-radius: 999px;
  overflow: hidden;
  background: #C9B295;
  box-shadow: 0 22px 44px -16px rgba(64, 12, 8, 0);
  transition: box-shadow 0.65s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9da3ad7aae29/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
