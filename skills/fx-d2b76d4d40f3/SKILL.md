---
name: fx-d2b76d4d40f3
description: "Recreate Cinematic Text — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Cinematic Text — original sequence

Use the [implementation guide](../../documentation/fx-d2b76d4d40f3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/CinematicText.tsx) around lines 1–129; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Cinematic storytelling copy, scrubbed by scroll. Each beat owns a timeline window and animates in → holds → out as the user scrolls through it (and reverses when scrolling back). A storm opener + a portal line ride Section 1; four story beats form the Hero text sequence before the Doom trailer; a closing line punctuates the trailer; and three beats narrate the Section 5 ending (Thor → Doom → Captain America). Original, movie-style copy. (The reserved AVENGERS: DOOMSDAY title is deliberately NOT here.)

Keep the original React / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-d2b76d4d40f3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
