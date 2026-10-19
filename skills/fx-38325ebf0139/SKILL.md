---
name: fx-38325ebf0139
description: "Recreate Scroll Line keyframe effect from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scroll Line keyframe effect

Use the [implementation guide](../../documentation/fx-38325ebf0139.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes scroll-line{0%{transform:translateY(-100%)}50%,100%{transform:translateY(100%)}}
- .scroll-line:after{content:'';position:absolute;inset:0;background:var(--cream);animation:scroll-line 2.5s ease-in-out infinite}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-38325ebf0139/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
