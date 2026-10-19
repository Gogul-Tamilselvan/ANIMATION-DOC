---
name: fx-f25fe4c15acf
description: "Recreate Gallery — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Gallery — original sequence

Use the [implementation guide](../../documentation/fx-f25fe4c15acf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Gallery/Gallery.tsx) around lines 1–245; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- THE PEOPLE BEHIND THE WORK — DriftWall.  Built to the supplied DriftWall reference, in this portfolio's language:   columns 5 · tilt 16° · turn -14° · perspective 1200 · depth 120   speed 42px/s · direction up · variance 0.45 · parallax 0.6 · lift 64   fade 0.6 · radius 14 · roll 0 · pauseOnHover false · grayscale false  Two deliberate departures from the reference, both to keep Gireesh's own photographs intact:   · overlayColor #060010 → the portfolio's white ground, as instructed   · dim 0.55 → tiles are NOT darkened. Depth reads through scale, the     perspective itself and the soft edge mask, so every face stays bright.  Tiles keep each photograph's TRUE aspect ratio rather than the reference's fixed 200×132, so nothing is stretched and the column rhythm varies naturally — the "slight variation between tiles" comes from the pictures.  Columns wrap seamlessly: each column's content is rendered twice and the offset wraps at half its height. Motion is a calm autonomous drift plus a scroll contribution, so the wall is alive when still and responds as the page moves. Pointer adds the parallax lean.
- const SPEED = 42; /* px/s base drift */
- const VARIANCE = 0.45; /* per-column speed spread */
- const PARALLAX = 0.6; /* pointer lean strength */
- const LIFT = 64; /* px of scroll-driven travel added across the section */
- const DIRECTION = -1; /* up */
- const COLS_DESKTOP = 4;
- const COLS_LAPTOP = 4;
- const COLS_TABLET = 3;
- const COLS_MOBILE = 2;
- scrub: true,
- const px = gsap.quickTo(wall, "x", { duration: 1.2, ease: "power3.out" });
- const py = gsap.quickTo(wall, "y", { duration: 1.2, ease: "power3.out" });
- duration: 0.9,
- ease: EASE.outExpo,
- stagger: 0.09,

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-f25fe4c15acf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
