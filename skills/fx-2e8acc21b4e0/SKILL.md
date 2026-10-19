---
name: fx-2e8acc21b4e0
description: "Recreate reveal — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# reveal — original sequence

Use the [implementation guide](../../documentation/fx-2e8acc21b4e0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/reveal.js) around lines 1–376; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry / visibility. 

- STAGE — the Rider, and the man beneath.  One fullscreen WebGL pass composites the entire scene as a full-bleed film frame — the footage IS the viewport:  · the skull footage is cover-fit: scaled proportionally to fill 100% of the viewport, outer edges cropped, the Rider kept centred — no box, no borders, no letterboxing, · the source frame is cropped (watermark removed), · a breathing hellfire glow, drifting embers and a faint foreground haze are layered over the footage for depth.  The signature interaction is a molten burn — an fbm-eaten hole following the cursor on a damped spring, with a flickering ember rim, char shadow, sparks and heat refraction, revealing the portrait pinned to the skull via a face-space affine map. ═══════════════════════════════════════════════════════════════
- const CROP = { u0: 0.088, v0: 0.005, u1: 0.888, v1: 0.962 };
- export const STAGE_ASPECT =
- export const FRAMING = {
- const FRAG = `#version 300 es

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-2e8acc21b4e0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
