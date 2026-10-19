---
name: fx-55e6397c4129
description: "Recreate #scFill interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# #scFill interaction

Use the [implementation guide](../../documentation/fx-55e6397c4129.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section4.css) around lines 364–374; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `#scFill`.

- #scFill { position: absolute;
  left: 0;
  top: -1px;
  height: 3px;
  width: calc(100% / 7);
  background: #5E120E;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-55e6397c4129/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
