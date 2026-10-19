---
name: fx-8ca43bdc2a76
description: "Recreate stage — original sequence from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# stage — original sequence

Use the [implementation guide](../../documentation/fx-8ca43bdc2a76.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/stage.js) around lines 1–394; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-stage], .gj-track, .gj-stage, .gj-env, .gj-light--bloom, .gj-light--sheen, .gj-light--floor, .gj-displays, [data-current], [data-total], .gj-progress, .gj-hint`.

- ========================================================================== Geetha Jewellers — collection stage Vertical scroll → horizontal cinematic movement of five physical displays.  The section is a tall track with a sticky 100vh stage. Scroll progress through the track becomes a continuous slot value t (0 … 4): t = 0     NECKLACES centred t = 0.5   necklaces leaving to the left, rings arriving from the right t = 1     RINGS centred … and so on. Every display is positioned from its signed distance to the centre (i - t), so the choreography is physically tied to the scroll position: scroll slowly and it moves slowly, stop and it stops. A short inertia lerp only smooths the steps of a mouse wheel. When a display settles in the centre, a golden light sweep crosses its jewellery once. ==========================================================================
- const SETTINGS = {
- const DESKTOP = {
- const COMPACT = {
- const N = collections.length;

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-8ca43bdc2a76/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
