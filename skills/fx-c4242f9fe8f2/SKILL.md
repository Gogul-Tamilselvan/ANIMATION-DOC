---
name: fx-c4242f9fe8f2
description: "Recreate .ft-mail interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ft-mail interaction

Use the [implementation guide](../../documentation/fx-c4242f9fe8f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 3232–3245; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ft-mail`.

- .ft-mail { display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px 16px;
  margin-top: clamp(26px, 5svh, 54px);
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.16);
  color: #f6f1ee;
  transition: border-color 0.4s var(--ease-soft), color 0.4s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c4242f9fe8f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
