---
name: fx-d6bc177c6007
description: "Recreate Lightbox · transition-colors duration-200 hover:text-white from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lightbox · transition-colors duration-200 hover:text-white

Use the [implementation guide](../../documentation/fx-d6bc177c6007.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/studio/Lightbox.tsx) around lines 92–92; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- className="on-noir absolute right-[4vw] top-[4vw] flex h-10 w-10 items-center justify-center text-white/70 transition-colors duration-200 hover:text-white"

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-d6bc177c6007/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
