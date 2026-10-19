---
name: fx-5cf7a4879067
description: "Recreate Can Rise keyframe effect from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Can Rise keyframe effect

Use the [implementation guide](../../documentation/fx-5cf7a4879067.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 97–97; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes can-rise{from{opacity:0;transform:translateY(40px) scale(.85) rotate(-8deg)}to{opacity:1;transform:none}}
- .detail-can{position:relative;z-index:3;animation:can-rise .9s cubic-bezier(.2,.9,.3,1.2) both,can-float 7s 1s ease-in-out infinite}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-5cf7a4879067/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
