---
name: fx-81d55c370efc
description: "Recreate Ignition flame front and charred burn-through from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Ignition flame front and charred burn-through

Use the [implementation guide](../../documentation/fx-81d55c370efc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/fire.js) around lines 1–149; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#ignition`.

- FBM domain warp stretches tall flame licks, ragged front climbs with spread, sparks ride flames and smoke sheens above. A noise threshold eats opaque curtain away while a bright charred rim follows the burn boundary.
- const FRAG = `#version 300 es

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-81d55c370efc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
