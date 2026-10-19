---
name: fx-e2b4011f57d5
description: "Recreate Video-clock curtains, dolly and cut leaks from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Video-clock curtains, dolly and cut leaks

Use the [implementation guide](../../documentation/fx-e2b4011f57d5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/Hero.jsx) around lines 104–292; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#film`.

- Native video time owns the opening. Opening slit and letterbox evolve, each shot receives a slow dolly and subject crop, Gaussian cut flashes illuminate edits, typography cue windows rise/hold/lift.
- const S = {

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-e2b4011f57d5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
