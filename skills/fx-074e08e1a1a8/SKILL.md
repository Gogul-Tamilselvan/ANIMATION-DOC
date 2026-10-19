---
name: fx-074e08e1a1a8
description: "Recreate product section · backdrop-blur-xl from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# product section · backdrop-blur-xl

Use the [implementation guide](../../documentation/fx-074e08e1a1a8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/product-section.tsx) around lines 411–411; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="rounded-2xl border border-white/10 bg-abyss/70 p-7 backdrop-blur-xl"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-074e08e1a1a8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
