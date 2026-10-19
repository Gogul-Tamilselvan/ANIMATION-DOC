---
name: fx-189489d21112
description: "Recreate text Particles — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# text Particles — original sequence

Use the [implementation guide](../../documentation/fx-189489d21112.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/lib/textParticles.ts) around lines 1–156; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Rasterize display text and sample its glyphs into a cloud of 3D points. Used to build the AVENGERS / DOOMSDAY title *out of particles* — the same cloud assembles into the words and later shatters apart on scroll.

Keep the original Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-189489d21112/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Text rasterization utility exists, but source audit found no active renderer consuming it; do not claim particle assembly/shatter is a functioning original effect.; A live particle-animation preview would require inventing a renderer/camera/timing caller; utility is preserved as code and is not itself an animation.
