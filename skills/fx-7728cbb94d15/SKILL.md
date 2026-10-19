---
name: fx-7728cbb94d15
description: "Recreate Contact image side wipes and editorial stagger from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Contact image side wipes and editorial stagger

Use the [implementation guide](../../documentation/fx-7728cbb94d15.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/contact.js) around lines 115–175; the excerpt alone may depend on its surrounding state.

Trigger: Scroll viewport. Target: `.ci-block`.

- Contact hero clips from right and photo scale1.06/x3 normalizes; copy/props reveal, shadow x9/12s and florals y-5/rotate1/9s loop. Secondary form blocks and location photo/quote/map have distinct reveal timelines.

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-7728cbb94d15/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
