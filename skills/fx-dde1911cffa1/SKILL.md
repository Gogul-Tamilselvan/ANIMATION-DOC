---
name: fx-dde1911cffa1
description: "Recreate Large Spline robot pointer-tracking rig from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Large Spline robot pointer-tracking rig

Use the [implementation guide](../../documentation/fx-dde1911cffa1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/script.js) around lines 900–960; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click according to scene. Target: `.rb`.

- Supplied robot scene retains lighting/materials; Head/Head2/Neck rig is damped to follow mouse while glass panels use independent scroll camera.

Keep the original JavaScript / CSS / Spline / WebGL implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-dde1911cffa1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
