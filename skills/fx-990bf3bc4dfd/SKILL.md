---
name: fx-990bf3bc4dfd
description: "Recreate Rise In keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Rise In keyframe effect

Use the [implementation guide](../../documentation/fx-990bf3bc4dfd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 686–689; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes rise-in {
  from { opacity: 0; transform: translateY(20px); filter: blur(5px); }
  to   { opacity: 1; transform: translateY(0); filter: blur(0); }
}
- .is-ready .fx-headline { animation: rise-in var(--d-text) var(--ease-cine) var(--t-headline) both; }
- .is-ready .fx-role-1   { animation: rise-in var(--d-text) var(--ease-cine) var(--t-role1) both; }
- .is-ready .fx-role-2   { animation: rise-in var(--d-text) var(--ease-cine) var(--t-role2) both; }
- .is-ready .fx-meta     { animation: rise-in var(--d-text) var(--ease-cine) var(--t-meta) both; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-990bf3bc4dfd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
