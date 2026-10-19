---
name: fx-4bd9b49a3e4c
description: "Recreate Unfoldmobile keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Unfoldmobile keyframe effect

Use the [implementation guide](../../documentation/fx-4bd9b49a3e4c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 17–17; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes unfoldMobile{0%,15%{opacity:0;transform:translate(100px,20px) rotate(0deg) scale(.85)}35%{opacity:1;transform:translate(calc(100px + var(--i)*3px),20px) rotate(calc(var(--i)*-2deg))}100%{opacity:1;transform:translate(calc(var(--i)*52px),calc(var(--i)*15px)) rotate(calc(-6deg + var(--i)*2deg))}}
- .hero-card{width:126px;left:calc(50% - 190px);animation-name:unfoldMobile!important;transform:translate(calc(var(--i)*52px),calc(var(--i)*15px)) rotate(calc(-6deg + var(--i)*2deg))}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-4bd9b49a3e4c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
