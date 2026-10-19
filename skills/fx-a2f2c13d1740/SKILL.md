---
name: fx-a2f2c13d1740
description: "Recreate site header · transition-[box-shadow,transform] duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_0_30px_rgba(79,195,255,0.5)] from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# site header · transition-[box-shadow,transform] duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_0_30px_rgba(79,195,255,0.5)]

Use the [implementation guide](../../documentation/fx-a2f2c13d1740.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/layout/site-header.tsx) around lines 104–104; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-black shadow-[0_0_18px_rgba(79,195,255,0.22)] transition-[box-shadow,transform] duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_0_30px_rgba(79,195,255,0.5)]"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a2f2c13d1740/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
