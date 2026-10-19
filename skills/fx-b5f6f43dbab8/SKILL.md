---
name: fx-b5f6f43dbab8
description: "Recreate Firefly keyframe effect from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Firefly keyframe effect

Use the [implementation guide](../../documentation/fx-b5f6f43dbab8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes firefly{0%,100%{opacity:0;transform:translate3d(0,10px,0)}50%{opacity:.65;transform:translate3d(14px,-20px,0)}}
- .particles i{position:absolute;width:2px;height:2px;border-radius:50%;background:#f7d5aa;box-shadow:0 0 10px #f9daa8;opacity:0;animation:firefly calc(6s + var(--i)*.3s) ease-in-out infinite;animation-delay:calc(var(--i)*-.8s)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b5f6f43dbab8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
