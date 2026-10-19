---
name: fx-545736f33f34
description: "Recreate fire — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# fire — original sequence

Use the [implementation guide](../../documentation/fx-545736f33f34.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/fire.js) around lines 1–149; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- IGNITION — the opening hellfire. A fullscreen procedural fire built from domain-warped fbm noise: flames climb from the bottom of a fully black screen, engulf it, then the sheet of fire burns through itself like film stock — noise-eaten holes with glowing charred rims unveil the hero.  Driven by four timeline params: spread    0→1   how far up the flame front has climbed intensity 0→1   global fire brightness burn      0→1.3 burn-through progress (alpha holes) embers    0→1   pre-ignition floating ember motes ═══════════════════════════════════════════════════════════════
- const FRAG = `#version 300 es

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-545736f33f34/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
