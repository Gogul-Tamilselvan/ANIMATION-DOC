---
name: fx-b43c3377bceb
description: "Recreate Channel color washes and drifting dot field from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Channel color washes and drifting dot field

Use the [implementation guide](../../documentation/fx-b43c3377bceb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/video.js) around lines 163–248; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.v-bg`.

- Chapter colors and glow interpolate over.7s;16 deterministic background dots drift on timed tracks.

Keep the original JavaScript / SVG / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b43c3377bceb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
