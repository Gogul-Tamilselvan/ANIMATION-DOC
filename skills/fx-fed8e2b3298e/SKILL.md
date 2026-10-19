---
name: fx-fed8e2b3298e
description: "Recreate .motion-ready .industry-card interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .motion-ready .industry-card interaction

Use the [implementation guide](../../documentation/fx-fed8e2b3298e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.css) around lines 9–11; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.motion-ready .industry-card`.

- .motion-ready .industry-card { opacity:0;transform:translateY(50px) rotate(2deg);transition:opacity .8s var(--ease),transform 1.05s var(--ease);transition-delay:var(--card-delay,0ms) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-fed8e2b3298e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
