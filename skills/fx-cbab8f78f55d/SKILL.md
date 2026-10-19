---
name: fx-cbab8f78f55d
description: "Recreate Persistent butterfly journey: stage thresholds from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Persistent butterfly journey: stage thresholds

Use the [implementation guide](../../documentation/fx-cbab8f78f55d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/lib/curve.ts) around lines 35–91; the excerpt alone may depend on its surrounding state.

Trigger: Scroll progression. 

- One parametric path per butterfly, blended through five shapes as the page
- Every stage is a blend, never a cut: the same twenty butterflies take each

Keep the original Framer Motion / Parametric curves implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-cbab8f78f55d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
