---
name: fx-05dc2454ac25
description: "Recreate Deterministic depth-layer petal field from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Deterministic depth-layer petal field

Use the [implementation guide](../../documentation/fx-05dc2454ac25.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/petals.js) around lines 155–215; the excerpt alone may depend on its surrounding state.

Trigger: Chapter progress q and ambient clock. 

- Seeded sprite field evaluates positions directly at q; baked lit/soft petals, streaks, twirl, opacity and depth layers preserve reverse scrubbing.

Keep the original JavaScript / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-05dc2454ac25/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
