---
name: fx-dd1b0b8188db
description: "Recreate .theme-btn interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .theme-btn interaction

Use the [implementation guide](../../documentation/fx-dd1b0b8188db.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 415–431; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.theme-btn`.

- .theme-btn { display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: radial-gradient(120% 120% at 30% 20%, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.03));
  color: rgba(245, 239, 233, 0.85);
  transition:
    border-color 0.35s var(--ease-soft),
    color 0.35s var(--ease-soft),
    box-shadow 0.35s var(--ease-soft),
    transform 0.2s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-dd1b0b8188db/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
