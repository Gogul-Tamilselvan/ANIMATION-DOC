---
name: fx-f2e58499acdf
description: "Recreate footer section · mix-blend-screen from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# footer section · mix-blend-screen

Use the [implementation guide](../../documentation/fx-f2e58499acdf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/footer-section.tsx) around lines 268–268; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="pointer-events-none absolute top-[68%] left-1/2 h-[14%] w-[46%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(79,195,255,0.28),transparent_70%)] opacity-30 mix-blend-screen blur-md"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-f2e58499acdf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
