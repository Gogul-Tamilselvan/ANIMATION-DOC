---
name: fx-ab3f27f1ef42
description: "Recreate Layered butterfly flight and wingbeat renderer from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Layered butterfly flight and wingbeat renderer

Use the [implementation guide](../../documentation/fx-ab3f27f1ef42.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/wings.js) around lines 250–310; the excerpt alone may depend on its surrounding state.

Trigger: Chapter progress q and ambient clock. 

- Baked butterfly sprites follow q-derived closed-form flight paths with independently clocked wingbeats, rear/front masking, petals and motes.

Keep the original JavaScript / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-ab3f27f1ef42/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
