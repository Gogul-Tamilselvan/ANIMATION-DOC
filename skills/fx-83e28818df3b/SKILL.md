---
name: fx-83e28818df3b
description: "Recreate .cursor-light interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cursor-light interaction

Use the [implementation guide](../../documentation/fx-83e28818df3b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 732–752; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.cursor-light`.

- .cursor-light { position: fixed;
  left: 0;
  top: 0;
  z-index: var(--z-light);
  width: 620px;
  height: 620px;
  margin: -310px 0 0 -310px;
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0;
  transition: opacity 1.8s ease;
  background: radial-gradient(circle,
    rgba(255, 130, 70, 0.09) 0%,
    rgba(255, 95, 40, 0.03) 45%,
    transparent 68%); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-83e28818df3b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
