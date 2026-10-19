---
name: fx-1025e3ded244
description: "Recreate New arrivals pointer spotlight from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# New arrivals pointer spotlight

Use the [implementation guide](../../documentation/fx-1025e3ded244.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/section2.js) around lines 68–128; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. 

- Pointer/focus state sets active garment card and counter; sibling spotlight treatments are controlled with matching CSS classes.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-1025e3ded244/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
