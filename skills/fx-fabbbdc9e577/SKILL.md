---
name: fx-fabbbdc9e577
description: "Recreate folio · make Panel from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# folio · make Panel

Use the [implementation guide](../../documentation/fx-fabbbdc9e577.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.js) around lines 117–186; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- el.style.setProperty('--w', w);
- el.style.setProperty('--h', h);
- el.style.setProperty('--th', tier === 'front' ? 4 : 2);
- if (spec.op) el.style.setProperty('--op', spec.op);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-fabbbdc9e577/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
