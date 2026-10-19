---
name: fx-8cd49da8ffa4
description: "Recreate .bs-item interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bs-item interaction

Use the [implementation guide](../../documentation/fx-8cd49da8ffa4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section5.css) around lines 173–182; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.bs-item`.

- .bs-item { flex: 1 1 0;
  min-width: 0;
  margin-top: var(--step);
  cursor: pointer;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-8cd49da8ffa4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
