---
name: fx-d34d41bdef07
description: "Recreate Vspin keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Vspin keyframe effect

Use the [implementation guide](../../documentation/fx-d34d41bdef07.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 614–614; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes vSpin { to { rotate: 360deg } }
- .v-hub-halo { position: absolute; inset: -1.8em; z-index: -1; border-radius: 50%; background: conic-gradient(#25d366, #2c9cfa, #7b5cff, #e1306c, #ff8a3d, #25d366); opacity: .4; filter: blur(1.4em); animation: vSpin 7s linear infinite }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d34d41bdef07/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
