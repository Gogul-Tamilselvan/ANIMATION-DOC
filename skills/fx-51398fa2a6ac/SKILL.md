---
name: fx-51398fa2a6ac
description: "Recreate Video Art Frame — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Video Art Frame — original sequence

Use the [implementation guide](../../documentation/fx-51398fa2a6ac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/intro/VideoArtFrame.tsx) around lines 1–247; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Luminance band, 0–1, over which the artwork's own background dissolves into the page. Everything brighter than `high` goes fully transparent, everything darker than `low` stays fully opaque, and the gap between them is the soft edge. Set `null` for footage that is already transparent.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-51398fa2a6ac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
