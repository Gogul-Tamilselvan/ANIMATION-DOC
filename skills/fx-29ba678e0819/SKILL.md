---
name: fx-29ba678e0819
description: "Recreate Elliptical conveyor drag and wheel/manual offset controls from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Elliptical conveyor drag and wheel/manual offset controls

Use the [implementation guide](../../documentation/fx-29ba678e0819.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.js) around lines 339–400; the excerpt alone may depend on its surrounding state.

Trigger: Pointer move / drag / controls. 

- tgtX = ((e.clientX - r.left) / r.width  - 0.5) * -2;
- tgtY = ((e.clientY - r.top)  / r.height - 0.5) * -2;
- if (e.target.closest('.fp.is-live')) section.classList.add('is-hovering');
- section.classList.remove('is-hovering');
- try { section.releasePointerCapture(dragId); } catch (err) {}
- wasDrag = moved > 6; dragId = null;   /* released means stopped */

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-29ba678e0819/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
