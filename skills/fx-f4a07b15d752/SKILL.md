---
name: fx-f4a07b15d752
description: "Recreate .cta interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cta interaction

Use the [implementation guide](../../documentation/fx-f4a07b15d752.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 353–375; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.cta`.

- .cta { display: inline-flex;
  align-items: center;
  gap: 1.4em;
  margin-top: 3.6vh;
  height: clamp(42px, 5.55vh, 53px);
  padding: 0 1.9em;
  border-radius: 999px;
  background: #F2E4CA;
  color: #4A1208;
  text-decoration: none;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(10px, 1.45vh, 14px);
  letter-spacing: 0.26em;
  text-transform: uppercase;
  box-shadow: 0 10px 30px rgba(12, 2, 1, 0.35);
  transition: background 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f4a07b15d752/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
