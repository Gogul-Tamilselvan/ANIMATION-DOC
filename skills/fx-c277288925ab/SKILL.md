---
name: fx-c277288925ab
description: "Recreate Menu top-down curtain and staggered links from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Menu top-down curtain and staggered links

Use the [implementation guide](../../documentation/fx-c277288925ab.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 345–405; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.shop-products`.

- Menu opens900ms/closes700ms; masked links rise115% over1100ms delayed330+i70ms; header content delayed500ms.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-c277288925ab/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
