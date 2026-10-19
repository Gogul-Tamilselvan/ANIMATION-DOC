---
name: fx-7a95f7c87625
description: "Recreate Liquid-scroll chase with shader heat, smear and frame dissolve from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Liquid-scroll chase with shader heat, smear and frame dissolve

Use the [implementation guide](../../documentation/fx-7a95f7c87625.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/ride.js) around lines 35–124; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#ride`.

- Critically damped progress scrubs30fps intra footage. Consecutive textures micro-dissolve; edge-only heat shimmer, velocity smear, progress warmth, edge fire and streaming embers intensify while pointer drifts camera.

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-7a95f7c87625/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
