---
name: fx-5740e83769f3
description: "Recreate Fadeup keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Fadeup keyframe effect

Use the [implementation guide](../../documentation/fx-5740e83769f3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
- .js .hero-enter{animation:fadeUp 1s var(--ease) .4s both}
- .product-demo.animate-demo .demo-chat .message{animation:fadeUp .65s var(--ease) both}
- .product-demo.animate-demo .demo-result{animation:fadeUp .6s var(--ease) 1s both}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-5740e83769f3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
