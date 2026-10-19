---
name: fx-0822caeaac5b
description: "Recreate Section anchor scroll and history choreography from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Section anchor scroll and history choreography

Use the [implementation guide](../../documentation/fx-0822caeaac5b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/main.js) around lines 97–182; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. 

- Navigation moves with Lenis duration1.5s; fallback native smooth scrolling and1700ms stalled-scroll recovery. Back/forward restore section and intro completion gates initial hash jump.

Keep the original JavaScript / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-0822caeaac5b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
