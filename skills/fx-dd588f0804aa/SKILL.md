---
name: fx-dd588f0804aa
description: "Recreate Coconut Float keyframe effect from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Coconut Float keyframe effect

Use the [implementation guide](../../documentation/fx-dd588f0804aa.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 10–10; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes coconut-float{0%,100%{translate:0 0}50%{translate:0 -12px}}
- .hero-coconut{position:absolute;width:38vw;max-width:680px;height:64vh;object-fit:contain;left:33.5%;top:27%;z-index:5;will-change:transform;animation:coconut-float 6s ease-in-out infinite;pointer-events:none}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-dd588f0804aa/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
