---
name: fx-02184cdc0fd7
description: "Recreate Keyframes: diya flicker from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: diya flicker

Use the [implementation guide](../../documentation/fx-02184cdc0fd7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/devotion.css) around lines 66–66; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.diya-fire`.

- transform:scale(1,1) rotate(-1deg)
- transform:scale(.95,1.07) rotate(2deg)
- transform:scale(1.04,.94) rotate(-2deg)
- transform:scale(.97,1.05) rotate(1deg)
- Exact keyframe stops: 0%,100%{transform:scale(1,1) rotate(-1deg)}25%{transform:scale(.95,1.07) rotate(2deg)}50%{transform:scale(1.04,.94) rotate(-2deg)}75%{transform:scale(.97,1.05) rotate(1deg)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-02184cdc0fd7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
