---
name: fx-f2d929f027be
description: "Recreate mission modal · backdrop-blur-md transition-colors duration-300 hover:border-primary/60 hover:text-glow from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# mission modal · backdrop-blur-md transition-colors duration-300 hover:border-primary/60 hover:text-glow

Use the [implementation guide](../../documentation/fx-f2d929f027be.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/mission-modal.tsx) around lines 100–100; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- className="absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-abyss/70 text-white backdrop-blur-md transition-colors duration-300 hover:border-primary/60 hover:text-glow"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-f2d929f027be/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
