---
name: fx-5b2cb54e8611
description: "Recreate .bs-arch interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bs-arch interaction

Use the [implementation guide](../../documentation/fx-5b2cb54e8611.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section5.css) around lines 223–233; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.bs-arch`.

- .bs-arch { position: relative;
  height: var(--arch-h);
  border-radius: 999px 999px 0 0;
  overflow: hidden;
  background: #C9B295;
  box-shadow: 0 22px 44px -16px rgba(64, 12, 8, 0);
  transition: box-shadow 0.65s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-5b2cb54e8611/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
