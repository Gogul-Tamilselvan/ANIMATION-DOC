---
name: fx-9b5dae7def28
description: "Recreate space · depth, straight from the 3D position from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# space · depth, straight from the 3D position

Use the [implementation guide](../../documentation/fx-9b5dae7def28.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/space.js) around lines 183–232; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- var sn = Math.sin(rad), cs = Math.cos(rad);
- /* opacity and veil compound, so each carries only part of the falloff:
- if (qo !== p.lastO) { p.el.style.setProperty('--o', qo); p.lastO = qo; }
- if (qv !== p.lastV) { p.veil.style.setProperty('--v', qv); p.lastV = qv; }
- return ease((self.revealT - 0.15 - far * 0.05 - (1 - far) * 0.42) / 0.55);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-9b5dae7def28/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
