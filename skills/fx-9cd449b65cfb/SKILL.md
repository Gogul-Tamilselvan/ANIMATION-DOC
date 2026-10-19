---
name: fx-9cd449b65cfb
description: "Recreate Four-frame row with forward-to-camera active print transitions · paint from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Four-frame row with forward-to-camera active print transitions · paint

Use the [implementation guide](../../documentation/fx-9cd449b65cfb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.js) around lines 139–186; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- pn.el.style.transform =
- if (qo !== pn.lastO) { pn.el.style.setProperty('--o', qo); pn.lastO = qo; }
- if (qv !== pn.lastV) { pn.veil.style.setProperty('--v', qv); pn.lastV = qv; }
- section.style.setProperty('--p', p.toFixed(4));

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-9cd449b65cfb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
