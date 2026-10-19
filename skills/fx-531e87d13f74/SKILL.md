---
name: fx-531e87d13f74
description: "Recreate Polaroid Card — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Polaroid Card — original sequence

Use the [implementation guide](../../documentation/fx-531e87d13f74.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/studio/PolaroidCard.tsx) around lines 1–103; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- One photograph on the paper.  Three nested elements because three different clocks are running: the stagger is static config, the tilt is a rAF loop reading the cursor, and the lift is a CSS transition on hover. Put them on one element and the transition smooths the already-smoothed tilt into lag.  The card is a button — clicking opens the larger view — but it carries no button chrome whatsoever. Give it an `href` later and it becomes a link to the piece instead, with no change to anything visual.

Keep the original React / Framer Motion / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-531e87d13f74/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
