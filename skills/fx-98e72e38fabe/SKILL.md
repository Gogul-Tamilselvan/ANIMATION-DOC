---
name: fx-98e72e38fabe
description: "Recreate Elliptical 3D portfolio conveyor with tangent yaw and depth brightness · frame from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Elliptical 3D portfolio conveyor with tangent yaw and depth brightness · frame

Use the [implementation guide](../../documentation/fx-98e72e38fabe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.js) around lines 283–323; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var e = ease(revealT / 0.46) * exitMul;
- scene.style.opacity = e.toFixed(3);
- if (wall)  wall.style.opacity  = (e * 0.95).toFixed(3);
- if (floor) floor.style.opacity = (e * 0.9).toFixed(3);
- if (ui)    ui.style.opacity    = ease((revealT - 0.85) / 0.5).toFixed(3);
- section.style.setProperty('--cam-x', (37.2 - camX * 2.1).toFixed(2) + '%');
- section.style.setProperty('--cam-y', (50 - camY * 1.5).toFixed(2) + '%');
- section.style.setProperty('--wall-x', (camX * PARALLAX).toFixed(1) + 'px');
- section.style.setProperty('--wall-y', (camY * PARALLAX * 0.6).toFixed(1) + 'px');

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-98e72e38fabe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
