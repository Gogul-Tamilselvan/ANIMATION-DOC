---
name: fx-27ad714eaca5
description: "Recreate Procedural torn paper with frayed illuminated rim from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Procedural torn paper with frayed illuminated rim

Use the [implementation guide](../../documentation/fx-27ad714eaca5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/paper/TornEdge.tsx) around lines 25–103; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Seeded wandering rip combines slow sweep, tremor, notches and fine fray. SVG fractal displacement frays vertically, white rim catches light and upper sheet casts soft shadow. A matched mask hides portrait lower body.

Keep the original Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-27ad714eaca5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
