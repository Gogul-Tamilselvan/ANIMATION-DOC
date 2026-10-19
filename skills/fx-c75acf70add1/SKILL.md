---
name: fx-c75acf70add1
description: "Recreate .na-desc interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-desc interaction

Use the [implementation guide](../../documentation/fx-c75acf70add1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 287–299; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.na-desc`.

- .na-desc { margin: 1.5vh auto 0;
  max-width: 16em;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-weight: 500;
  font-size: clamp(13px, 1.95vh, 19px);
  line-height: 1.4;
  color: rgba(87, 19, 16, 0.82);
  transition: color 0.55s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c75acf70add1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
