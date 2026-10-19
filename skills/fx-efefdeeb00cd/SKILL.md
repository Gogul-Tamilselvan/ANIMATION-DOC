---
name: fx-efefdeeb00cd
description: "Recreate Autoplay collection rails and synchronized feature swaps from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Autoplay collection rails and synchronized feature swaps

Use the [implementation guide](../../documentation/fx-efefdeeb00cd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/sections.js) around lines 185–370; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-rail]`.

- Visible phase rails cycle active items; arrows/keyboard/touch pause/restart; hero images crossfade, feature regions swap, sliding track translates by -100% per item, focus variables move and gold/silver tabs synchronize.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-efefdeeb00cd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
