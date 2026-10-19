---
name: fx-112673887995
description: "Recreate .card-media img interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .card-media img interaction

Use the [implementation guide](../../documentation/fx-112673887995.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 226–235; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.card-media img`.

- .card-media img { width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.04);
  transition:
    transform 1.2s cubic-bezier(0.2, 0.65, 0.2, 1),
    filter 0.8s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-112673887995/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
