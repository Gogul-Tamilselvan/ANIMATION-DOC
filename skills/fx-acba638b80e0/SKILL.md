---
name: fx-acba638b80e0
description: "Recreate atmos — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# atmos — original sequence

Use the [implementation guide](../../documentation/fx-acba638b80e0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/atmos.js) around lines 1–165; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- ATMOSPHERE — the supernatural world Chapter III travels through.  One fullscreen pass carries every ambient effect, so the whole environment costs a single draw call:  · hellfire licking in from the edges of the screen · embers rising, and slower glowing ash drifting across · thin smoke moving through the scene · heat distortion that warps the fire and smoke it belongs to · occasional light flashes reflecting off the flames · blast moments — a fiery shockwave that briefly lights the world and scatters sparks, fired at story beats via pulse()  Everything is driven by chapter progress, so the world escalates as the visitor travels deeper. Deliberately restrained: the images stay the subject, this is the room they hang in. ═══════════════════════════════════════════════════════════════
- const FRAG = `#version 300 es

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-acba638b80e0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
