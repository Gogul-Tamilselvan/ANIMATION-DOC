---
name: fx-93c8255e01e7
description: "Recreate 3D coconut split and product-can reveal from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# 3D coconut split and product-can reveal

Use the [implementation guide](../../documentation/fx-93c8255e01e7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/product-scene.tsx) around lines 96–126; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click. 

- Scroll.17–.27 opens halves; reveal.56–.69 closes/exits coconut and scales can from.15→1, can rotates across later progress; mouse damp.055 adds subtle rig rotation.

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-93c8255e01e7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
