---
name: fx-4d898f34315e
description: "Recreate gsap · gsap Init from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# gsap · gsap Init

Use the [implementation guide](../../documentation/fx-4d898f34315e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/gsap/gsap.js) around lines 8–25; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `[data-anim-gsap]`.

- gsap.from(chars, {
- opacity: 0,
- duration: 0.5,
- stagger: { amount: 0.5 },

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4d898f34315e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original HTML fragment is empty; a visual preview would require inventing consuming markup/content.
