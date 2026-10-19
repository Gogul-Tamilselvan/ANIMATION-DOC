---
name: fx-d165e49b5271
description: "Recreate .na-cta interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-cta interaction

Use the [implementation guide](../../documentation/fx-d165e49b5271.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 154–174; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.na-cta`.

- .na-cta { display: inline-flex;
  align-items: center;
  gap: 1.2em;
  margin-top: 3.8vh;
  padding: 1.75vh 1.7em;
  border-radius: 3px;
  background: #581115;
  color: #F2E4CA;
  text-decoration: none;
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  font-size: clamp(9px, 1.4vh, 13px);
  letter-spacing: 0.27em;
  text-transform: uppercase;
  transition: background 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d165e49b5271/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
