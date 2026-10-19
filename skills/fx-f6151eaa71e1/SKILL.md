---
name: fx-f6151eaa71e1
description: "Recreate Vanishing exposure and silhouette sparks from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Vanishing exposure and silhouette sparks

Use the [implementation guide](../../documentation/fx-f6151eaa71e1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.jsx) around lines 391–443; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `#world`.

- At scroll .40–.47 the walker overexposes; crossing .47 fires a white flash and 60/130 sparks from the silhouette, scattering crows.

Keep the original React / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-f6151eaa71e1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
