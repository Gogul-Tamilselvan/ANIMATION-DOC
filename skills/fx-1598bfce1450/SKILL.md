---
name: fx-1598bfce1450
description: "Recreate Editorial statement and receding skill reel from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Editorial statement and receding skill reel

Use the [implementation guide](../../documentation/fx-1598bfce1450.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/script.js) around lines 1272–1332; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click according to scene. Target: `.ed`.

- Statement enters left; skills arrive from right one by one, reel drifts to newest focused item and older items recede.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1598bfce1450/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
