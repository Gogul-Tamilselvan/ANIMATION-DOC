---
name: fx-d9d9483d8458
description: "Recreate .word-inner interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .word-inner interaction

Use the [implementation guide](../../documentation/fx-d9d9483d8458.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.css) around lines 5–5; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.word-inner`.

- .word-inner { display:inline-block;transform:translateY(108%) rotate(3deg);transform-origin:0 100%;transition:transform 1.05s var(--ease);transition-delay:var(--word-delay,0ms) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d9d9483d8458/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
