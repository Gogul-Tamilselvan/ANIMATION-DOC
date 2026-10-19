---
name: fx-8aff333ea8ad
description: "Recreate behind · lerp from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# behind · lerp

Use the [implementation guide](../../documentation/fx-8aff333ea8ad.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.js) around lines 147–194; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function lerp(a, b, t) { return a + (b - a) * t; }
- var x  = lerp(A[0], B[0], f), y  = lerp(A[1], B[1], f);
- var z  = lerp(A[2], B[2], f), ry = lerp(A[3], B[3], f);
- var rz = lerp(A[4], B[4], f), v  = lerp(A[5], B[5], f);
- var o  = lerp(A[6], B[6], f);
- pn.el.style.transform =
- if (qo !== pn.lastO) { pn.el.style.setProperty('--o', qo); pn.lastO = qo; }
- if (qv !== pn.lastV) { pn.veil.style.setProperty('--v', qv); pn.lastV = qv; }
- section.style.setProperty('--p', p.toFixed(4));

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-8aff333ea8ad/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
