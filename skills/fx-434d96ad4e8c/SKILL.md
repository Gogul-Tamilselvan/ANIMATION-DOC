---
name: fx-434d96ad4e8c
description: "Recreate .ci-icon interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ci-icon interaction

Use the [implementation guide](../../documentation/fx-434d96ad4e8c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/contact.css) around lines 179–192; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ci-icon`.

- .ci-icon { flex: none;
  width: clamp(40px, 5.8vh, 52px);
  height: clamp(40px, 5.8vh, 52px);
  border-radius: 50%;
  background: #5A1512;
  color: #F2E4CA;
  display: grid;
  place-items: center;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-434d96ad4e8c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
