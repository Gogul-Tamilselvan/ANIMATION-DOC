---
name: fx-e55602e350ce
description: "Recreate SVG logo light pulse from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# SVG logo light pulse

Use the [implementation guide](../../documentation/fx-e55602e350ce.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/header.js) around lines 15–75; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll / demo bus. Target: `.nav-link`.

- Dash offset advances.0105/ms at damped speed1+hover3.2+boost; scroll/message bus accelerate pulse, boost decays520ms/speed damps170ms.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-e55602e350ce/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
