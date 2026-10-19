---
name: fx-7ebf11d936b3
description: "Recreate cursor · mouse Actions from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# cursor · mouse Actions

Use the [implementation guide](../../documentation/fx-7ebf11d936b3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/cursor/cursor.js) around lines 40–82; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. Target: `[data-anim-cursor]`.

- cursor.style.opacity = 0
- cursor.style.removeProperty('opacity')
- ? (cursorPointer.style.transform = `translate3d(${
- ? (cursorShadow.style.transform = `translate3d(${

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-7ebf11d936b3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: No standalone source HTML fragment or authored consuming markup is available for this module. Primary-page usage, when present, remains separate.
