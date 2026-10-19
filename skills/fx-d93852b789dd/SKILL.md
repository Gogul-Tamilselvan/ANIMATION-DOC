---
name: fx-d93852b789dd
description: "Recreate Scene Driver — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Scene Driver — original sequence

Use the [implementation guide](../../documentation/fx-d93852b789dd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/SceneDriver.tsx) around lines 1–52; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- The heartbeat. One component owns the shared clock, decays the impulse channels, smooths the pointer, and spawns lightning while the storm rages. Everything else just reads `signals`.

Keep the original React / React Three Fiber / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-d93852b789dd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
