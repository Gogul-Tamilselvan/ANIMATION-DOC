---
name: fx-c5fb46cfea1c
description: "Recreate Elliptical 3D portfolio conveyor with tangent yaw and depth brightness · place from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Elliptical 3D portfolio conveyor with tangent yaw and depth brightness · place

Use the [implementation guide](../../documentation/fx-c5fb46cfea1c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.js) around lines 210–270; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var st = Math.sin(r), ct = Math.cos(r);
- if (p.lastO !== 0) { p.el.style.setProperty('--o', 0); p.lastO = 0; }
- var face = Math.cos(yaw * Math.PI / 180);
- p.el.style.setProperty('--tx', (X * FU).toFixed(1) + 'px');
- p.el.style.setProperty('--ty', (c.y * FU).toFixed(1) + 'px');
- p.el.style.setProperty('--tz', (Z * FU).toFixed(1) + 'px');
- p.el.style.setProperty('--yaw', yaw.toFixed(2) + 'deg');
- p.el.style.setProperty('--tilt', tilt.toFixed(2) + 'deg');
- if (qo !== p.lastO) { p.el.style.setProperty('--o', qo); p.lastO = qo; }
- if (qv !== p.lastV) { p.veil.style.setProperty('--v', qv); p.lastV = qv; }

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-c5fb46cfea1c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
