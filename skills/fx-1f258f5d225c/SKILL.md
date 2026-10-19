---
name: fx-1f258f5d225c
description: "Recreate Flash Overlay — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Flash Overlay — original sequence

Use the [implementation guide](../../documentation/fx-1f258f5d225c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/FlashOverlay.tsx) around lines 1–38; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Whole-frame lightning flash. Sits above the stage so every strike briefly illuminates the entire composition — footage included. Kept subtle so it reads as light bloom, not a white wash.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1f258f5d225c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
