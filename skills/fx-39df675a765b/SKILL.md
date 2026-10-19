---
name: fx-39df675a765b
description: "Recreate Double thunder character reveal from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Double thunder character reveal

Use the [implementation guide](../../documentation/fx-39df675a765b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.jsx) around lines 444–526; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#world`.

- At .56 and .62 the corner figures appear with two bolts 160ms apart, glowing light wrap, a white-gold flash, frame shake, ground fireball, expanding shockwave and 70/150 sparks.

Keep the original React / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-39df675a765b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
