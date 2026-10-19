---
name: fx-7172c3349e15
description: "Recreate Finale Section · transition-opacity duration-300 hover:opacity-55 from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale Section · transition-opacity duration-300 hover:opacity-55

Use the [implementation guide](../../documentation/fx-7172c3349e15.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/FinaleSection.tsx) around lines 134–134; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="label flex items-center text-[#4c4e53] transition-opacity duration-300 hover:opacity-55"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-7172c3349e15/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
