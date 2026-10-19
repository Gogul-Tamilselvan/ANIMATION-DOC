---
name: fx-b1567ff72c97
description: "Recreate space · visibility, scroll travel, exit from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# space · visibility, scroll travel, exit

Use the [implementation guide](../../documentation/fx-b1567ff72c97.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/space.js) around lines 345–380; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- self.scene.style.opacity = self.exitMul.toFixed(3);
- if (self.wall) self.wall.style.opacity = (self.exitMul * 0.9).toFixed(3);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-b1567ff72c97/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
