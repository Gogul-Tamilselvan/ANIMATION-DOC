---
name: fx-0955837202bc
description: "Recreate Archive volume pointer parallax and drag rotation from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Archive volume pointer parallax and drag rotation

Use the [implementation guide](../../documentation/fx-0955837202bc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/space.js) around lines 295–344; the excerpt alone may depend on its surrounding state.

Trigger: Pointer move / drag / controls. 

- self.mx = ((e.clientX - r.left) / r.width - 0.5) * -2;
- self.my = ((e.clientY - r.top) / r.height - 0.5) * -2;
- if (e.target.closest('.pan.is-near')) el.classList.add('is-hovering');
- el.classList.remove('is-hovering');
- el.classList.add('is-dragging', 'is-engaged');
- el.classList.remove('is-dragging');
- try { el.releasePointerCapture(dragId); } catch (err) {}

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-0955837202bc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
