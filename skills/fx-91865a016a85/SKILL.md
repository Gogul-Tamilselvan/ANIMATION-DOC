---
name: fx-91865a016a85
description: "Recreate Transformation title and scroll film handoff from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Transformation title and scroll film handoff

Use the [implementation guide](../../documentation/fx-91865a016a85.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/becoming.js) around lines 324–371; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `#becoming`.

- Title tracking widens during exhale, then frame-free transformation footage rises from black; scroll owns its playhead and reverses without autoplay/loop.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-91865a016a85/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
