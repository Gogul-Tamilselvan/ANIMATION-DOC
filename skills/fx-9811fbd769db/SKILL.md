---
name: fx-9811fbd769db
description: "Recreate Light Journey — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Light Journey — original sequence

Use the [implementation guide](../../documentation/fx-9811fbd769db.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Journey/LightJourney.tsx) around lines 1–469; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- THE JOURNEY v2 — light-cable tunnel (LightTunnel as the concept reference; engine built from scratch to its parameter language: cables, pulses, waviness, sway, glow, fade near/far, color variance, mouse influence).  · 20 wavy light cables (10 on mobile) converge toward a vanishing point;   additive-blended shader pulses travel outward along them — energy   moving through a living system, with direction, depth and falloff. · SCROLL IS THE JOURNEY: the section pins for ~4 viewports. Scroll   progress (not just velocity) drives travel, pulse energy and the color   progression — blue → orange → coral → purple → green — so the journey   has a beginning, middle and climax. Velocity feel comes free from the   double smoothing (scrub → travel-lerp): flick fast and the tunnel   surges, then settles. Touch uses native scrolling. · The pointer leans the camera and sways the tunnel — atmospheric, ±0.06. · THE EXIT: light intensity peaks, then the cables dissolve as white   returns and the next section arrives — the same compression-into-white   grammar as the opening tunnel. · Minimal chapter labels sit over the depth; the full story stays in   screen-reader text. prefers-reduced-motion gets a calm static frame.
- const PALETTE = ["#0072E3", "#FF6A00", "#FF2E0F", "#AB54F7", "#00AA3C"];
- const JOURNEY_VIEWPORTS = CHAPTERS.length;
- const DEPTH = 30;
- const RADIUS = 1.12;
- const WAVINESS = 0.3;
- const TRAVEL_TOTAL = 26; /* pulse-phase travel across the journey */
- const T_EXIT = 0.9; /* white return begins */
- const CH_START = 0.06;
- const CH_END = 0.86;
- const CH_SPAN = (CH_END - CH_START) / CHAPTERS.length;
- const VERT = /* glsl */ `
- const FRAG = /* glsl */ `
- const CABLES = compact ? 10 : 20;
- const DPR_CAP = compact ? 1.5 : 2;
- const STEPS = 26;
- scrub: 0.6,

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL / Canvas 2D / GLSL / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-9811fbd769db/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
