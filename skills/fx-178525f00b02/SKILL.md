---
name: fx-178525f00b02
description: "Recreate Channel cluster closing relocation and masked headline from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Channel cluster closing relocation and masked headline

Use the [implementation guide](../../documentation/fx-178525f00b02.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/video.js) around lines 236–321; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.v-cluster`.

- At16–16.7s cluster moves to responsive final location and scale; fades18.6–19.0. Final words reveal at16.6+i*.07 from110% and exit-110%.

Keep the original JavaScript / SVG / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-178525f00b02/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
