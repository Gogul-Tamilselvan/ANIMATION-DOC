---
name: fx-0093cbd31972
description: "Recreate Animated Face · iris tracks the cursor from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face · iris tracks the cursor

Use the [implementation guide](../../documentation/fx-0093cbd31972.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) around lines 125–177; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- el.style.setProperty('--ex', cx.toFixed(3))
- el.style.setProperty('--ey', cy.toFixed(3))

Keep the original Framer Motion / requestAnimationFrame / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-0093cbd31972/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
