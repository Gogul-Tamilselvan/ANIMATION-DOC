---
name: fx-8ce82829b950
description: "Recreate site header · transition-colors duration-300 hover:text-glow from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# site header · transition-colors duration-300 hover:text-glow

Use the [implementation guide](../../documentation/fx-8ce82829b950.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/layout/site-header.tsx) around lines 210–210; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- className="font-heading rounded-lg py-3 text-4xl font-semibold tracking-[-0.02em] text-white transition-colors duration-300 hover:text-glow"

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-8ce82829b950/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
