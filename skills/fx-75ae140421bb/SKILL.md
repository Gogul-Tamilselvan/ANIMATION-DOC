---
name: fx-75ae140421bb
description: "Recreate .cl-open:hover interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cl-open:hover interaction

Use the [implementation guide](../../documentation/fx-75ae140421bb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/contact.css) around lines 541–547; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.cl-open:hover`.

- .cl-open:hover { background: #FFFDF6;
  border-color: rgba(90, 23, 18, 0.8);
  transform: translateY(-1px); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-75ae140421bb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
