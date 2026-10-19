---
name: fx-a1ace44745e9
description: "Recreate Walk Section — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Walk Section — original sequence

Use the [implementation guide](../../documentation/fx-a1ace44745e9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.jsx) around lines 1–888; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-wcue]`.

- SECTION II — OUT OF THE DARK / THE STORM  One sticky stage, one canvas, one continuous scene driven by scroll:   ACT I   (p 0 → .46)   The winged man walks out of the dark toward us into                        a red ember haze, lighting up into colour; crows                        gather and circle; fire climbs both sides of the                        frame, leaning toward the mouse and flaring with it.          (.40 → .47)   He overexposes — light builds on his body…  FLASH   (p = .47)     …white flash. He is gone; sparks burst where he                        stood; the crows scatter into the dark.  ACT II  (p = .56)     THUNDER — a bolt strikes; the warrior appears in                        the left corner.          (p = .62)     THUNDER — the arena man appears in the right corner.          (.56 → .70)   The arch rises behind them — a frame from the film:                        the storm sky, the torch-lit crowd, fires both sides;                        distant lightning deep in the clouds and real fire                        up both edges of the frame (WebGL, lib/fire.js).          (.67 → .90)   The smoking man walks out of the dark, down the                        middle, toward us.                        Click anywhere in the storm to call down a strike.   Scroll positions decide WHAT is on stage; the flashes and bolts are  timed events fired when you cross their threshold (either direction),  so they always hit hard no matter how fast you scroll.   Figures are blended INTO the scene, not pasted on it: the background  light bleeds around their edges (light wrap), they're graded toward the  scene's colour, reflect in the wet ground, and low smoke drifts across  their feet.   All figures are transparent WebP sequences cut from the supplied clips  (scripts/cutout-walk.py, scripts/cutout-figure.py) and play continuously.  The two storm figures are drawn at the same height, feet on one ground line.
- const P_OVEREXPOSE = 0.4;
- const P_FLASH = 0.47;
- const P_BOLT_A = 0.56;
- const P_BOLT_B = 0.62;
- const P_SMOKER = 0.67; // the third man starts walking out of the dark
- const CUES = {
- const V = 6;
- const HALO_M = 0.15; // transparent margin around the light-wrap silhouette
- const FOG_N = small ? 5 : 8;
- const S = { top: 0, range: 1, p: 0, prevP: 0, vel: 0, time: 0, last: performance.now(), visible: false,
- const R = fw * 0.95;
- const R = H * 0.42 * (0.45 + 0.55 * Math.min(1, im.age / 0.2));

Keep the original React / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-a1ace44745e9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
