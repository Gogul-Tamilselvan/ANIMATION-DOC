---
name: fx-d68b806eb0b8
description: "Recreate .link::after,.bts rule,.bts arrow,.burger span,.secnav list a visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .link::after,.bts rule,.bts arrow,.burger span,.secnav list a visual treatment

Use the [implementation guide](../../documentation/fx-d68b806eb0b8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/hero.css) around lines 491–492; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.link::after,.bts__rule,.bts__arrow,.burger span,.secnav__list a`.

- transition:none;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d68b806eb0b8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
