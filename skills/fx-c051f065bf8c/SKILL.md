---
name: fx-c051f065bf8c
description: "Recreate Print queue drag, controls and hover focus from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Print queue drag, controls and hover focus

Use the [implementation guide](../../documentation/fx-c051f065bf8c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.js) around lines 231–315; the excerpt alone may depend on its surrounding state.

Trigger: Pointer move / drag / controls. 

- section.classList.add('is-dragging');
- tx = ((e.clientX - r.left) / r.width  - 0.5) * -2;
- ty = ((e.clientY - r.top)  / r.height - 0.5) * -2;
- section.classList.remove('is-dragging');
- try { section.releasePointerCapture(e.pointerId); } catch (err) {}
- if (e.target.closest('.bsp.is-live')) section.classList.add('is-hovering');
- section.classList.remove('is-hovering');

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-c051f065bf8c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
