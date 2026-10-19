---
name: fx-9c3475e0e777
description: "Recreate Review theatre deck convergence from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Review theatre deck convergence

Use the [implementation guide](../../documentation/fx-9c3475e0e777.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.js) around lines 195–242; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. 

- Review scale.73→1/y100→0 while back cards converge x±150 and rotate24→10 degrees; smaller mobile offsets.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-9c3475e0e777/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
