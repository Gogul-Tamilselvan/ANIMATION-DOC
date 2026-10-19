---
name: fx-445cbebf4eb2
description: "Recreate .menu.is-open interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .menu.is-open interaction

Use the [implementation guide](../../documentation/fx-445cbebf4eb2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 962–975; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.menu.is-open`.

- .menu.is-open { opacity: 1;
  visibility: visible;
  transform: none;
  pointer-events: auto;
                                                                   
  -webkit-backdrop-filter: blur(18px) saturate(112%);
          backdrop-filter: blur(18px) saturate(112%);
  transition:
    opacity 400ms ease,
    transform 460ms cubic-bezier(.16, .8, .26, 1),
    visibility 0s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-445cbebf4eb2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
