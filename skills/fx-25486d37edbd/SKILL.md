---
name: fx-25486d37edbd
description: "Recreate Fade In keyframe effect from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Fade In keyframe effect

Use the [implementation guide](../../documentation/fx-25486d37edbd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 644–647; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
- .is-ready .fx-atmo   { animation: fade-in var(--d-atmo) var(--ease-soft) var(--t-atmo) both; }
- .is-ready .fx-header::before,
.is-ready .fx-header::after { opacity: 0; animation: fade-in var(--d-surface) var(--ease-soft) var(--t-surface) both; }
- .hero { animation: fade-in 1s ease both; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-25486d37edbd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
