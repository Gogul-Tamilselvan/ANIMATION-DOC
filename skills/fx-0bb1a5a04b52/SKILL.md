---
name: fx-0bb1a5a04b52
description: "Recreate Best sellers arch spotlight entrance from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Best sellers arch spotlight entrance

Use the [implementation guide](../../documentation/fx-0bb1a5a04b52.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/section5.js) around lines 108–168; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.bs-arch`.

- Items rise26px with0.13s stagger, arch clip wipes, image normalizes, label/shop/nav fade; transform cleanup hands control to CSS spotlight.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-0bb1a5a04b52/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
