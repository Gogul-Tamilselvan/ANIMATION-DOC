---
name: fx-f5536e5ad7ec
description: "Recreate Paper Run — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Paper Run — original sequence

Use the [implementation guide](../../documentation/fx-f5536e5ad7ec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/paper/PaperRun.tsx) around lines 1–55; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- THE SHEET One piece of graph paper, the height of the whole document, with everything else laid on top of it.  This started as a sheet per section and that was wrong — not subtly wrong, visibly wrong: two sheets meeting produce a dead straight tonal seam across the page at the section boundary, which is the one thing a physical sheet never does. It also gets the model backwards. There is one sheet. The black page in section 03 is a second sheet lying on top of it, and the tear is how you see the first one again underneath.  The crease map tiles seamlessly (stitchTiles) so running it 2500px tall costs nothing and keeps the creases at a constant physical scale from top to bottom, instead of stretching them into streaks.  It also owns the pointer vector, since it is the outermost thing that reacts to it.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-f5536e5ad7ec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
