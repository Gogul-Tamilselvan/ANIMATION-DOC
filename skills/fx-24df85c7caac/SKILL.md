---
name: fx-24df85c7caac
description: "Recreate Five-display scroll fan with depth and reflected floor from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Five-display scroll fan with depth and reflected floor

Use the [implementation guide](../../documentation/fx-24df85c7caac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/stage.js) around lines 1–325; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `[data-stage]`.

- Pinned scroll maps 0..4 slots; x/y/scale/opacity/brightness interpolate desktop or compact keys, .55 smoothstep blend and exponential11/s inertia. Reflection/shadows follow each transparent display; golden center sweeps arm after150ms.
- const SETTINGS = {
- const DESKTOP = {
- const COMPACT = {
- const N = collections.length;

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-24df85c7caac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
