---
name: fx-c6bd9aa77629
description: "Recreate .flow-node interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flow-node interaction

Use the [implementation guide](../../documentation/fx-c6bd9aa77629.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 471–478; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.flow-node`.

- .flow-node { position: absolute; z-index: 1; left: calc(var(--x) * 1%); top: calc(var(--y) * 1%); translate: -50% -50%;
  width: 214px; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 15px;
  background: #fff; border: 1px solid #dde5f0; box-shadow: 0 8px 18px -10px rgb(12 52 116 / .3);
  cursor: grab; user-select: none; -webkit-user-select: none;
  transition: border-color .3s, box-shadow .3s, opacity .45s, scale .45s var(--ease); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c6bd9aa77629/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
