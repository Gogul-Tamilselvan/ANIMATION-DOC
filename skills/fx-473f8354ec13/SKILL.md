---
name: fx-473f8354ec13
description: "Recreate Hold-to-grow flower field from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hold-to-grow flower field

Use the [implementation guide](../../documentation/fx-473f8354ec13.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 1238–1332; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `#field`.

- Holding grows procedural white-page stems and the central daisy, with circular hold progress. Completion blooms into the first photograph and releases scrolling.
- const HOLD_C = 2 * Math.PI * 30;

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-473f8354ec13/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
