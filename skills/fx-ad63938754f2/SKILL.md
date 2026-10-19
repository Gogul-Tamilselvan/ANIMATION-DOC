---
name: fx-ad63938754f2
description: "Recreate Feature panel scroll lift and scale from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Feature panel scroll lift and scale

Use the [implementation guide](../../documentation/fx-ad63938754f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.js) around lines 190–242; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. 

- Feature panels approach from75px (24px mobile) and scale.965→1 through smoothstep entry range.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ad63938754f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
