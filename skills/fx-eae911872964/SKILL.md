---
name: fx-eae911872964
description: "Recreate .motion-ready:not(.reduce-motion) .hero-card:hover .hero-card-face interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .motion-ready:not(.reduce-motion) .hero-card:hover .hero-card-face interaction

Use the [implementation guide](../../documentation/fx-eae911872964.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.motion-ready:not(.reduce-motion) .hero-card:hover .hero-card-face`.

- .motion-ready:not(.reduce-motion) .hero-card:hover .hero-card-face { transform:translateY(-16px) rotate(-3deg) scale(1.03) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-eae911872964/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
