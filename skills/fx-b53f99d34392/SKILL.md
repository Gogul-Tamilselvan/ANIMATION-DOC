---
name: fx-b53f99d34392
description: "Recreate Torn Edge — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Torn Edge — original sequence

Use the [implementation guide](../../documentation/fx-b53f99d34392.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/paper/TornEdge.tsx) around lines 1–103; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- A hand-torn edge.  Three things are doing the work, and all three are needed — drop any one and it collapses back into an SVG divider:    1. the wandering line     (see lib/tear.ts — sweep + tremor + notches)   2. a displacement filter  fractal noise pushed hard on the vertical axis,                             which frays the silhouette at the pixel level                             the way separated paper fibres actually look   3. the white rim          exposed fibre catching the light, plus the soft                             shadow the upper sheet casts onto the one below
- const VB_W = 1600

Keep the original Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b53f99d34392/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
