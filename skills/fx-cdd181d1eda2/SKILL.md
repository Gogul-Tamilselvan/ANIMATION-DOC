---
name: fx-cdd181d1eda2
description: "Recreate Heart Pop keyframe effect from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Heart Pop keyframe effect

Use the [implementation guide](../../documentation/fx-cdd181d1eda2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 128–128; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes heart-pop{30%{transform:scale(.78)}60%{transform:scale(1.22)}100%{transform:scale(1)}}
- .wish-button.pop{animation:heart-pop .6s var(--ease)}
- .wish-header.pop svg,.product-save.pop{animation:heart-pop .6s var(--ease)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-cdd181d1eda2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
