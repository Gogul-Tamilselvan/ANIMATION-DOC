---
name: fx-ce8f15fa81c7
description: "Recreate .na-arrow interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-arrow interaction

Use the [implementation guide](../../documentation/fx-ce8f15fa81c7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 407–422; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.na-arrow`.

- .na-arrow { width: clamp(34px, 4.7vh, 44px);
  height: clamp(34px, 4.7vh, 44px);
  border-radius: 50%;
  border: 1px solid rgba(90, 23, 18, 0.45);
  background: transparent;
  color: var(--s2-maroon);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.45s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.45s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ce8f15fa81c7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
