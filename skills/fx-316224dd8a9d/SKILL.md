---
name: fx-316224dd8a9d
description: "Recreate Canvas organic ink-blot portal fallback from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# Canvas organic ink-blot portal fallback

Use the [implementation guide](../../documentation/fx-316224dd8a9d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/portal/portal.js) around lines 161–206; the excerpt alone may depend on its surrounding state.

Trigger: Portal CTA click. 

- 0.16 * Math.sin(a * lobes + time * 0.9 + seedBase) +
- 0.09 * Math.sin(a * (lobes * 2.3) - time * 1.3 + seedBase * 2.1)
- const x = cx + Math.cos(a) * r
- const y = cy + Math.sin(a) * r

Keep the original Canvas 2D / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-316224dd8a9d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
