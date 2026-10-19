---
name: fx-13dd5a13065c
description: "Recreate .pill-dot interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pill-dot interaction

Use the [implementation guide](../../documentation/fx-13dd5a13065c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 368–377; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.pill-dot`.

- .pill-dot { height: 43px;
  width: 43px;
  border: 1px solid #ffffff60;
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: transform 0.5s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-13dd5a13065c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
