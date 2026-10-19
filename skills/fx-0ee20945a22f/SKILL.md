---
name: fx-0ee20945a22f
description: "Recreate Navigation sliding pill from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Navigation sliding pill

Use the [implementation guide](../../documentation/fx-0ee20945a22f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/header.js) around lines 42–102; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll / demo bus. Target: `.nav-link`.

- Pointer/focus measures link width and x relative to nav to position glider.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-0ee20945a22f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
