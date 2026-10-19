---
name: fx-1867aa5a3018
description: "Recreate Memory chapter petals blossoms and butterflies from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Memory chapter petals blossoms and butterflies

Use the [implementation guide](../../documentation/fx-1867aa5a3018.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/memory.js) around lines 412–472; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer / video playback. 

- Scroll phase paint(q) synchronizes video, text, layered petals, dust, blossoms, heart and two butterfly flights.

Keep the original JavaScript / CSS / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1867aa5a3018/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
