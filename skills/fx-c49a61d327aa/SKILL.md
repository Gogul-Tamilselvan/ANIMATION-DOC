---
name: fx-c49a61d327aa
description: "Recreate Bird Drift keyframe effect from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Bird Drift keyframe effect

Use the [implementation guide](../../documentation/fx-c49a61d327aa.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes bird-drift{from{transform:translate3d(-7px,8px,0)}to{transform:translate3d(15px,-7px,0)}}
- .bird{position:absolute;left:calc(var(--i)*13%);top:calc(mod(var(--i),3)*18px);width:calc(13px + var(--i)*1.5px);color:#fff3e3;animation:bird-drift 5s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.7s)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c49a61d327aa/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
