---
name: fx-a4c7c142c5cd
description: "Recreate Title Reveal — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Title Reveal — original sequence

Use the [implementation guide](../../documentation/fx-a4c7c142c5cd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/TitleReveal.tsx) around lines 1–79; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Section 7 — the AVENGERS: DOOMSDAY title reveal.  A fullscreen autoplay + loop cinematic video (muted · playsInline · no controls), object-fit cover — behaves like a cinematic background, not a player. It fades in as the timeline artwork exits; playback is gated to the section so it never restarts or flickers. Swap ASSETS.titleVideo to change it.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-a4c7c142c5cd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
