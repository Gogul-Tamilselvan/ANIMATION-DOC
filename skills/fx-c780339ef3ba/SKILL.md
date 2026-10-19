---
name: fx-c780339ef3ba
description: "Recreate Simultaneous tool-card materialization and physical drift from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Simultaneous tool-card materialization and physical drift

Use the [implementation guide](../../documentation/fx-c780339ef3ba.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene2/cards.js) around lines 118–175; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- Twelve perspective-projected cards share one materialization value, rise together, make damped correction, hold, then individually float; cursor parallax depends on depth. Parked engine preserved in source.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-c780339ef3ba/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Procedural scene2 is retained but parked; active src/scene2/boot2.js plays supplied film. A separate original-engine adapter is needed to preview this dormant implementation.
