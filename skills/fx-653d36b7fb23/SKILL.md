---
name: fx-653d36b7fb23
description: "Recreate .bs-shop interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bs-shop interaction

Use the [implementation guide](../../documentation/fx-653d36b7fb23.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section5.css) around lines 265–286; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.bs-shop`.

- .bs-shop { position: absolute;
  left: 50%;
  bottom: 2.4vh;
  transform: translateX(-50%);
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.9em;
  color: #F6ECDA;
  text-decoration: none;
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  font-size: clamp(8px, 1.25vh, 12px);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  white-space: nowrap;
  opacity: 0.85;
  transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-653d36b7fb23/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
