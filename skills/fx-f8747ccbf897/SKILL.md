---
name: fx-f8747ccbf897
description: "Recreate Cta Pulse keyframe effect from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Cta Pulse keyframe effect

Use the [implementation guide](../../documentation/fx-f8747ccbf897.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 53–53; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes cta-pulse{0%,100%{box-shadow:0 0 0 0 #174b3266}50%{box-shadow:0 0 0 6px #174b3200}}
- .cta-dot{background:var(--green);animation:cta-pulse 2s ease-in-out infinite}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f8747ccbf897/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
