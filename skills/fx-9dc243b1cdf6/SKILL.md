---
name: fx-9dc243b1cdf6
description: "Recreate Waterfall keyframe effect from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Waterfall keyframe effect

Use the [implementation guide](../../documentation/fx-9dc243b1cdf6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes waterfall{to{transform:translateY(400%)}}
- .water-motion i{position:absolute;top:-50%;left:calc(var(--i)*11%);height:43%;width:1px;background:linear-gradient(transparent,#e4f4ffdd,transparent);animation:waterfall calc(1.8s + var(--i)*.2s) linear infinite;animation-delay:calc(var(--i)*-.45s)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9dc243b1cdf6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
