---
name: fx-30f8187bb681
description: "Recreate ride — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# ride — original sequence

Use the [implementation guide](../../documentation/fx-30f8187bb681.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/ride.js) around lines 1–359; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `#ride-canvas, .cap`.

- CHAPTER II — THE RIDE THROUGH HELL A scroll-directed cinematic sequence.  The 8-second dolly-out footage is never played: the visitor's scroll IS the projector. Scroll maps to a smoothed progress value that scrubs the video (blob-loaded so every seek is instant), and the same progress — plus scroll velocity — drives the environment: heat distortion, radial speed-blur, ember density, edge fire, and a warming grade that all rise as the Rider is revealed. Everything is a pure function of progress, so scrubbing backward rewinds the world exactly.  Modular: swap `videoSrc`/`crop`/`captions` in the config and the interaction logic is untouched. ═══════════════════════════════════════════════════════════════
- const CONFIG = {
- const FRAG = `#version 300 es
- const A = ((CONFIG.crop.u1 - CONFIG.crop.u0) * CONFIG.vidW) /
- /* liquid scrub: a critically-damped spring — the timeline eases

Keep the original GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-30f8187bb681/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
