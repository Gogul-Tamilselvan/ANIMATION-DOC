---
name: fx-66067de4ba37
description: "Recreate Story Stack — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Story Stack — original sequence

Use the [implementation guide](../../documentation/fx-66067de4ba37.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/StoryStack.tsx) around lines 1–238; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Section 3 — the Cinematic Story Stack.  One pinned sequence (the fixed .stage is the pin) containing six fullscreen poster panels. As `signals.story` scrubs 0→1, each panel rises from the bottom, eases to a settle with a slight scale, and stacks OVER the previous one — casting a soft shadow and pushing the earlier chapter back into shadow. Everything is scroll-driven; the shared green atmosphere (WebGL, z-index 3) washes over every panel so the background stays consistent throughout.  Each panel is one uploaded artwork (object-fit: cover, full viewport) with a bottom-right title + description themed by a per-panel accent — so the subject of the poster stays clear while the text stays readable. The reveal/stack animation is unchanged.
- const N = CHAPTERS.length;

Keep the original React / WebGL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-66067de4ba37/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
