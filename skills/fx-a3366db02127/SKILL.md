---
name: fx-a3366db02127
description: "Recreate Unfold keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Unfold keyframe effect

Use the [implementation guide](../../documentation/fx-a3366db02127.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes unfold{0%,15%{opacity:0;transform:translate(-10px,100px) rotate(0) scale(.8)}35%{opacity:1;transform:translate(calc(var(--i)*5px),100px) rotate(calc(var(--i)*-2deg)) scale(.9)}100%{opacity:1;transform:translate(calc(var(--i)*64px),calc(var(--i)*28px)) rotate(calc(-5deg + var(--i)*1.5deg))}}
- .js .hero-card{animation:unfold 1.6s var(--ease) both;animation-delay:calc(.2s + var(--i)*.045s)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-a3366db02127/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
