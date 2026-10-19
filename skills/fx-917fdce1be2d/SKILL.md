---
name: fx-917fdce1be2d
description: "Recreate Design Stack — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Design Stack — original sequence

Use the [implementation guide](../../documentation/fx-917fdce1be2d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Stack/DesignStack.tsx) around lines 1–310; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- MY DESIGN STACK — full-viewport spiral orbit  Engine rebuilt from the Archimedean-spiral reference. Kept:   · Archimedean path (radius falls linearly with angle → evenly spaced arms)   · arc-length reparameterization — a lookup table inverts cumulative arc     length so equal steps along the PATH give equal visual gaps. Without it,     cards bunch up near the center.   · continuous delta-time advance, tangent-derived rotation, fade at both     ends of the path, scale attenuation toward the center, depth ordering.  Adapted for this portfolio:   · The path is an ELLIPSE matched to the viewport, not a circle. A circular     spiral on a 16:9 screen can only be as wide as the screen is tall, which     leaves the sides empty; the ellipse fills all four edges. The arc-length     table is rebuilt whenever the aspect ratio changes, so spacing stays     visually even under that anisotropic scaling.   · Rotation is applied as a BANK taken straight from the tangent vector     (lean ∝ dy/|d|). Aligning cards to the raw tangent would flip half the     labels upside down; this keeps the lean-into-the-curve read with every     name upright, and is continuous so it never jumps at angle wrap.   · DOM, not canvas — glassmorphism, per-card hover and screen-reader access     are impossible on canvas. 23 nodes, transform + opacity only (~0.15ms of     scripting per frame), driven by the shared gsap ticker and gated by an     IntersectionObserver so it stops when off screen.
- const TWO_PI = Math.PI * 2;
- const TURNS = 1.9;
- const PHASE = -Math.PI * 0.5;
- const INNER_WIDE = 0.4;
- const INNER_COMPACT = 0.62;
- const SPEED = 0.021; /* path fractions per second (~48s per full traverse) */
- const HOVER_SLOW = 0.16;
- const FADE_IN = 0.09;
- const FADE_OUT = 0.3;
- const SCALE_POW = 0.5;
- const LEAN_MAX = 11; /* degrees */
- const M = 1000;
- const K = 1024;
- const N = cards.length;

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-917fdce1be2d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
