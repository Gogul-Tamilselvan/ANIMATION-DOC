---
name: fx-2b8c6e2187e8
description: "Recreate Tunnel Intro — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Tunnel Intro — original sequence

Use the [implementation guide](../../documentation/fx-2b8c6e2187e8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Intro/TunnelIntro.tsx) around lines 1–505; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- SECTION 01 — THE OPENING. The live Three.js Gallery Tunnel seen through "GIREESH", stretched into a ~5.5-viewport cinematic journey that hands over to the real Hero.  Journey design:   · The section pins; pin progress maps to tunnel travel through an     ease-in curve (p^1.35) — the deeper you go, the faster panels pass.   · Motion is double-smoothed for physicality: scrub smoothing feeds a     travel-lerp, which feeds the reference's camera-chase lerp. Slow     scrolling drifts; hard flicks accelerate; nothing ever snaps.   · A slow idle drift keeps the world alive before the first scroll.   · THE TRANSITION (final ~22%): background and fog lerp to white while     the fog wall closes in — the world compresses into brightness, the     typography dissolves into the page (inside becomes white like the     outside), the canvas releases, the nav arrives, and the Hero rises.   · Nav is hidden while the journey runs (body class, see Nav.module.css).   · Mobile: reduced grid, fewer segments, tighter DPR cap.   · Reduced motion: a single static masked frame, no pin.
- const TUNNEL_WIDTH = 2;
- const TUNNEL_HEIGHT = 1.8;
- const SEGMENT_DEPTH = 1;
- const LINE_RADIUS = 0.003;
- const SCROLL_TO_Z = 0.05;
- const CAMERA_CHASE = 0.1;
- const FADE_IN = 1;
- const BACKGROUND = "#0a0a0c";
- const LINE_COLOR = "#9a9aa0";
- const COLORS = ["#FF6A00", "#AB54F7", "#FF2E0F", "#0072E3", "#00AA3C", "#FFB200"];
- const IMAGES = [
- const JOURNEY_VIEWPORTS = 5.5; /* pinned scroll length */
- const STAGES = 6; /* progress rail: 01 … 06 */
- const TRAVEL_UNITS = 1050; /* total tunnel travel across the journey */
- const TRAVEL_CURVE = 1.35; /* ease-in: the journey accelerates toward its climax */
- const IDLE_DRIFT = 5; /* travel units/s while resting — the world never freezes */
- const T_START = 0.78; /* transition begins (brighten) */
- const T_RELEASE = 0.9; /* canvas begins to release (fade) */
- const MOUSE_X = 0.11;
- const MOUSE_Y = 0.07;
- const GRID = compact ? 3 : 4;
- const NUM_SEGMENTS = compact ? 11 : 15;
- const FOG_FAR = NUM_SEGMENTS * SEGMENT_DEPTH * 0.95;
- const DPR_CAP = compact ? 1.5 : 2;
- scrub: 0.6,

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-2b8c6e2187e8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
