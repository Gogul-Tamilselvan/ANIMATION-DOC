---
name: fx-8bed20619e98
description: "Recreate .wk-return interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .wk-return interaction

Use the [implementation guide](../../documentation/fx-8bed20619e98.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2210–2232; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.wk-return`.

- .wk-return { display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 5svh;
  padding: 13px 26px;
  border-radius: 99px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: #fff;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
  pointer-events: auto;
  transition:
    border-color 0.35s var(--ease-soft),
    background-color 0.35s var(--ease-soft),
    box-shadow 0.35s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-8bed20619e98/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
