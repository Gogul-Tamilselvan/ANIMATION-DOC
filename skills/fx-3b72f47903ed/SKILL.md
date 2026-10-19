---
name: fx-3b72f47903ed
description: "Recreate tear — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# tear — original sequence

Use the [implementation guide](../../documentation/fx-3b72f47903ed.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/lib/tear.ts) around lines 1–187; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Builds the wandering line of a hand-torn paper edge.  Real torn paper is not a wave. It is a slow sweep (where the hand travelled), a medium tremor (where the fibres resisted), a fine fray, and every so often a sudden notch where the sheet gave way all at once. All four are layered here — that combination is what stops it reading as a repeating SVG divider.
- const OVERFILL = 24

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3b72f47903ed/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
