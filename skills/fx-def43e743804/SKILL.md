---
name: fx-def43e743804
description: "Recreate product section · backdrop-blur-xl from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# product section · backdrop-blur-xl

Use the [implementation guide](../../documentation/fx-def43e743804.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/product-section.tsx) around lines 379–379; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/[0.06] p-7 shadow-[0_0_44px_rgba(79,195,255,0.14)] backdrop-blur-xl"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-def43e743804/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
