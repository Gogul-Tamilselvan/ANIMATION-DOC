---
name: fx-3ac9bd10b64a
description: "Recreate Interactive photograph tap wave from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Interactive photograph tap wave

Use the [implementation guide](../../documentation/fx-3ac9bd10b64a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 1607–1640; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#story`.

- Tap triggers the active Life renderer ripple and throws photo-specific petals, seeds or sparks; active neighboring film frames alone keep rendering.
- const L = state.afterOn ? PE.life : FRAMES[curIdx].plate.life;

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-3ac9bd10b64a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
