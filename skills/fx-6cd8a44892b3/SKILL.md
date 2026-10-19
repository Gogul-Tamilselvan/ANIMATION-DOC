---
name: fx-6cd8a44892b3
description: "Recreate Billboard — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Billboard — original sequence

Use the [implementation guide](../../documentation/fx-6cd8a44892b3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/site/Billboard.jsx) around lines 1–214; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Billboard — the concept's LED tower: a stack of offset screen modules built as real CSS 3D boxes. All geometry is in units of --u (the width of the front face); the camera sits low, close to the front-right corner.    A   upper front module (the key image, top half)   B   middle module — sticks out to the left and slightly forward   B2  inset panel on B, a little proud of it (the visible seam)   C   base module — full width   T   black box protruding from the right side (the words)  Motion: HOLD → TURN → SETTLE → HOLD, swaying between two angles. Every turn fades ALL the screens to the next content set, so the tower lands on a new frame each time. The rhythm only runs while the billboard is on screen and the tab is visible; static with reduced motion; ±cubePointer° pointer parallax on desktop only.
- const IMG_REGION = { x: 0, y: 0, w: 1, h: 1.3 }; // where the key image is mapped (u)
- const A = [0.12, 0, 0, 0.88, 0.8, 0.52];
- const B = [0, 0.5, 0.035, 1, 0.8, 0.52];
- const C = [0, 1.3, 0, 1.02, 0.26, 0.52];
- const T = [1, 0.34, -0.04, 0.09, 0.44, 0.26];
- const R = IMG_REGION;

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-6cd8a44892b3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
