---
name: fx-067cbec86d02
description: "Recreate .swatch interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .swatch interaction

Use the [implementation guide](../../documentation/fx-067cbec86d02.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 1171–1185; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.swatch`.

- .swatch { width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 13px 6px 11px;
  border: 1px solid rgba(90, 23, 18, 0.22);
  border-radius: 3px;
  background: rgba(255, 252, 245, 0.55);
  cursor: pointer;
  transition: border-color 0.4s, background 0.4s, transform 0.4s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-067cbec86d02/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
