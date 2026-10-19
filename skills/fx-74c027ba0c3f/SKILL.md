---
name: fx-74c027ba0c3f
description: "Recreate .burger interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .burger interaction

Use the [implementation guide](../../documentation/fx-74c027ba0c3f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 893–910; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.burger`.

- .burger { position: relative;
  display: grid;
  place-items: center;
  width: clamp(38px, 3.5vw, 54px);
  height: clamp(38px, 3.5vw, 54px);
  padding: 0;
  border: 1px solid rgba(233, 228, 216, .34);
  border-radius: 50%;
  background: rgba(0, 0, 0, .12);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 450ms ease, background 450ms ease, transform 500ms cubic-bezier(.16, .8, .26, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-74c027ba0c3f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
