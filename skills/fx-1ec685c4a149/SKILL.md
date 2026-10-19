---
name: fx-1ec685c4a149
description: "Recreate Horizontal Reel — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Horizontal Reel — original sequence

Use the [implementation guide](../../documentation/fx-1ec685c4a149.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/HorizontalReel.tsx) around lines 1–191; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Section 4 — the Horizontal Cinematic Timeline.  The fixed .stage is the pin; vertical scroll scrubs `signals.reel` 0→1 and the strip travels right→left, so the viewer feels like they're moving through a sequence of scenes rather than scrolling a page. Each frame comes into focus as it passes screen-centre (scale + opacity + a slight turn), with a subtle parallax on its inner content. Placeholder video frames only — real clips drop into `.screen` later without touching the motion.  reel 0.00–0.08  intro  — fades/scales in as the story stack recedes reel 0.08–0.90  travel — the strip slides through all four scenes reel 0.90–1.00  outro  — pushes back + fades as the finale rises  Each scene is one of the uploaded character clips (real <video>: autoplay · loop · muted · playsInline · no controls · object-fit cover). Playback is gated to the section — the videos play while the reel is on-screen and pause when it isn't, so they never restart or flicker while the strip travels.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1ec685c4a149/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
