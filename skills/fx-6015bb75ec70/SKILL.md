---
name: fx-6015bb75ec70
description: "Recreate Click-to-call lightning from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Click-to-call lightning

Use the [implementation guide](../../documentation/fx-6015bb75ec70.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.jsx) around lines 489–509; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#world`.

- In the storm above .8, clicking fires a bolt at the pointer, .22 flash, shake, impact and 30/60 sparks; .6 second cooldown.

Keep the original React / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-6015bb75ec70/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
