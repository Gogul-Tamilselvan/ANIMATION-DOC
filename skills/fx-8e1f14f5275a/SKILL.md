---
name: fx-8e1f14f5275a
description: "Recreate hooks · use Pointer Vector from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# hooks · use Pointer Vector

Use the [implementation guide](../../documentation/fx-8e1f14f5275a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/lib/hooks.ts) around lines 52–114; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. 

- el.style.setProperty('--px', cx.toFixed(4))
- el.style.setProperty('--py', cy.toFixed(4))

Keep the original Framer Motion / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth-effects/fx-8e1f14f5275a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
