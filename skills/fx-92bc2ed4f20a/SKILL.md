---
name: fx-92bc2ed4f20a
description: "Recreate .commerce .ct-btn interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .commerce .ct-btn interaction

Use the [implementation guide](../../documentation/fx-92bc2ed4f20a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 85–109; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.commerce .ct-btn`.

- .commerce .ct-btn { display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1.3em;
  padding: 1.75vh 1.9em;
  border: none;
  border-radius: 3px;
  background: #581115;
  color: #F2E4CA;
  text-decoration: none;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  font-size: clamp(10px, 1.4vh, 13px);
  letter-spacing: 0.27em;
  text-transform: uppercase;
  transition: background 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-92bc2ed4f20a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
