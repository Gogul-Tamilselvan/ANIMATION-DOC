---
name: fx-394af5cd0244
description: "Recreate Timeline Image — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Timeline Image — original sequence

Use the [implementation guide](../../documentation/fx-394af5cd0244.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/TimelineImage.tsx) around lines 1–77; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Section 6 — the MCU timeline artwork.  The uploaded image is a tall vertical timeline (Iron Man → Doomsday). Rather than crop it to a thin fullscreen slice, it fills the viewport WIDTH and pans vertically as `signals.mcu` scrubs 0→1 — so the whole saga is revealed top to bottom, no bars, no empty space. A cinematic title sits in the bottom-right while the artwork travels behind it. Fades in from the battle, out into the title reveal. Swap ASSETS.timelineImg to change the artwork.
- const IMG_ASPECT = 3354 / 700; // tall

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-394af5cd0244/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
