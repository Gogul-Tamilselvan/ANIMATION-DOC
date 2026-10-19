---
name: fx-336a3654d775
description: "Recreate particle field · Particle Field from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# particle field · Particle Field

Use the [implementation guide](../../documentation/fx-336a3654d775.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/particle-field.tsx) around lines 63–161; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- const x = bubble.x + Math.sin(bubble.phase) * bubble.sway;
- ctx.strokeStyle = `rgba(167, 231, 255, ${bubble.alpha})`;
- ctx.stroke();
- ctx.fillStyle = `rgba(183, 194, 207, ${mote.alpha * (0.6 + 0.4 * Math.sin(mote.pulse))})`;

Keep the original GSAP / Framer Motion / Canvas 2D / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-336a3654d775/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
