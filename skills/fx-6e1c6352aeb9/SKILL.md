---
name: fx-6e1c6352aeb9
description: "Recreate Time-machine rail draw and clock awakening from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Time-machine rail draw and clock awakening

Use the [implementation guide](../../documentation/fx-6e1c6352aeb9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene3/timeline3.js) around lines 1–70; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Room warms .3s; rail draws 1s; dial/hand resolve1.9s; year cards stagger2.6s; figure3.5s; floor rings rotate4s; rail energy4.5s; user gains time control5.4s.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-6e1c6352aeb9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
