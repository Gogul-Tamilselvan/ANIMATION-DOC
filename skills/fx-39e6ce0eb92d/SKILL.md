---
name: fx-39e6ce0eb92d
description: "Recreate .wk-detail interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .wk-detail interaction

Use the [implementation guide](../../documentation/fx-39e6ce0eb92d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2240–2257; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.wk-detail`.

- .wk-detail { position: absolute;
  inset: 0;
  z-index: 50;
  visibility: hidden;
  opacity: 0;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 3svh;
  background:
    radial-gradient(62% 24% at 50% 103%, #5c0f08 0%, rgba(30, 4, 2, 0) 70%),
    #060202;
  transition: opacity 0.3s var(--ease-soft), visibility 0s linear 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-39e6ce0eb92d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
