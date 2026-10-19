---
name: fx-a74d22cebccc
description: "Recreate .text-link:hover span,.light-link:hover span interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .text-link:hover span,.light-link:hover span interaction

Use the [implementation guide](../../documentation/fx-a74d22cebccc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 2–2; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.text-link:hover span,.light-link:hover span`.

- .text-link:hover span,.light-link:hover span { transform:translate(3px,-3px) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-a74d22cebccc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
