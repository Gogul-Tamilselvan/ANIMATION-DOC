---
name: fx-fc6966537396
description: "Recreate Journey — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Journey — original sequence

Use the [implementation guide](../../documentation/fx-fc6966537396.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Journey/Journey.tsx) around lines 1–275; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- THE JOURNEY — depth-travel storytelling (Gallery Tunnel as the benchmark).  What we took from the reference's engine:   · forward motion through Z — here real CSS `translateZ` planes inside a     `perspective` container instead of a Three.js camera   · smooth camera interpolation — ScrollTrigger's scrub smoothing plays the     role of CAMERA_CHASE: the scene eases toward the scroll target   · fog / depth fade — opacity + a touch of blur as a function of distance;     on a white canvas, fading to white IS the fog   · appear from the distance, pass the camera — chapters travel from far Z,     hold a focus plateau to be read, then fly past and dissolve   · recycling — a fixed set of nodes is repositioned every update; nothing     is created or destroyed while scrolling   · rAF-driven, GPU-only writes (transform + opacity), ResizeObserver-free     (ScrollTrigger handles invalidation on resize)  What we deliberately did NOT take: WebGL and the image walls. Seven text planes don't need a render pipeline — DOM keeps the typography crisp, selectable and screen-readable, and the design-system tokens apply directly.
- const Z_STEP = 620; /* px of depth between chapters */
- const Z_PAST = 480; /* how far past the camera a chapter flies */
- const FOCUS_HOLD = 0.34; /* |d| below this = fully in focus (reading time) */
- const AHEAD_VISIBLE = 1.65; /* chapters further ahead than this are gone */
- scrub: 0.8 /* the "camera chase" — eases toward the scroll target */,
- duration: 0.9,
- ease: EASE.outExpo,
- stagger: 0.09,
- duration: 1,
- ease: EASE.outExpo,

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-fc6966537396/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original component context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
