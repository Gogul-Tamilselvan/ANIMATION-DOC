---
name: fx-de3d84a814e3
description: "Recreate .ab-detail interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-detail interaction

Use the [implementation guide](../../documentation/fx-de3d84a814e3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1503–1522; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ab-detail`.

- .ab-detail { position: absolute;
  inset: 7svh clamp(20px, 4vw, 76px) 5svh;
  z-index: 6;
  visibility: hidden;
  opacity: 0;
  transform: scale(0.32);
  border: 1px solid rgba(255, 80, 50, 0.35);
  border-radius: 5px;
  overflow: hidden;
  box-shadow:
    0 40px 120px -30px rgba(0, 0, 0, 0.75),
    0 0 70px -18px rgba(200, 30, 15, 0.35);
  transition:
    transform 0.65s var(--ease-cine),
    opacity 0.45s var(--ease-soft),
    visibility 0s linear 0.65s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-de3d84a814e3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
