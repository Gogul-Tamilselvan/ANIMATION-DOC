---
name: fx-0d917e381529
description: "Recreate .go-back interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .go-back interaction

Use the [implementation guide](../../documentation/fx-0d917e381529.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 1114–1134; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.go-back`.

- .go-back { display: inline-flex;
  align-items: center;
  gap: 0.7em;
  margin: 0 0 2.8vh;
  padding: 10px 2px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(10px, 1.45vh, 12px);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #581115;
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0d917e381529/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
