---
name: fx-6fed1f748a5b
description: "Recreate Bride portrait gaze tilt from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Bride portrait gaze tilt

Use the [implementation guide](../../documentation/fx-6fed1f748a5b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 121–128; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.editorial-portrait .rising-figure img`.

- Bride rotates around Y ±5deg and X ±2deg with1.2s power3 chase, returning to zero on leave.
- const ry=gsap.quickTo(bride,'rotationY',{duration:1.2,ease:'power3'}),rx=gsap.quickTo(bride,'rotationX',{duration:1.2,ease:'power3'});

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-6fed1f748a5b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
