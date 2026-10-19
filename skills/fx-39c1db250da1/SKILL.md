---
name: fx-39c1db250da1
description: "Recreate .auth-alt a interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .auth-alt a interaction

Use the [implementation guide](../../documentation/fx-39c1db250da1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 199–208; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.auth-alt a`.

- .auth-alt a { color: #581115;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid rgba(90, 23, 18, 0.45);
  padding-bottom: 1px;
  transition: opacity 0.35s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-39c1db250da1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
