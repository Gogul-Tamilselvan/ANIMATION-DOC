---
name: fx-5adc19d086e8
description: "Recreate site header · backdrop-blur-md transition-colors duration-300 hover:border-primary/50 from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# site header · backdrop-blur-md transition-colors duration-300 hover:border-primary/50

Use the [implementation guide](../../documentation/fx-5adc19d086e8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/layout/site-header.tsx) around lines 158–158; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-colors duration-300 hover:border-primary/50 lg:hidden"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-5adc19d086e8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
