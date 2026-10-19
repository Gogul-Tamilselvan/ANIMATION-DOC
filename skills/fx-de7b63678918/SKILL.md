---
name: fx-de7b63678918
description: "Recreate Clientsrighttoleft keyframe effect from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# Clientsrighttoleft keyframe effect

Use the [implementation guide](../../documentation/fx-de7b63678918.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 17–17; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes clientsRightToLeft{to{transform:translateX(-50%)}}
- .logo-track{display:flex;width:max-content;animation:clientsRightToLeft 36s linear infinite;will-change:transform}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-de7b63678918/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
