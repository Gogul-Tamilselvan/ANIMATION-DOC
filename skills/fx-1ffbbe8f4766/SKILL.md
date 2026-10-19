---
name: fx-1ffbbe8f4766
description: "Recreate Halo keyframe effect from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Halo keyframe effect

Use the [implementation guide](../../documentation/fx-1ffbbe8f4766.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes halo{0%{transform:scale(.8);opacity:0}30%{opacity:.6}100%{transform:scale(1.35);opacity:0}}
- .hotspot:before{content:'';position:absolute;inset:-8px;border:1px solid #fff5;border-radius:50%;animation:halo 4s ease-out infinite}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-1ffbbe8f4766/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
