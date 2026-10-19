---
name: fx-e1793d863771
description: "Recreate Central Portrait · backdrop-blur-sm from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Central Portrait · backdrop-blur-sm

Use the [implementation guide](../../documentation/fx-e1793d863771.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/CentralPortrait.tsx) around lines 132–132; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="label absolute bottom-[27%] left-1/2 -translate-x-1/2 rounded-full bg-white/70 px-3 py-1.5 text-center text-[0.5rem] leading-[1.5] whitespace-nowrap text-[#6d7078] backdrop-blur-sm sm:bottom-[16%]"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-e1793d863771/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
