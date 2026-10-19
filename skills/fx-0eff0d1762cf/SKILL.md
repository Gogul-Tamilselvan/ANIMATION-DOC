---
name: fx-0eff0d1762cf
description: "Recreate .scent-card interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .scent-card interaction

Use the [implementation guide](../../documentation/fx-0eff0d1762cf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 516–527; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.scent-card`.

- .scent-card { position: relative;
  overflow: hidden;
  border-radius: 10px;
  text-align: left;
  height: 400px;
  padding: 0;
  color: var(--cream);
  isolation: isolate;
  transition: box-shadow 0.4s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0eff0d1762cf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
