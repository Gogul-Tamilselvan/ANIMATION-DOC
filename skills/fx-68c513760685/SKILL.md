---
name: fx-68c513760685
description: "Recreate .hdr burger[aria expanded=\"true\"] span:first child state interaction from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hdr burger[aria expanded="true"] span:first child state interaction

Use the [implementation guide](../../documentation/fx-68c513760685.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/app.css) around lines 521–521; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.hdr__burger[aria-expanded="true"] span:first-child`.

- @media (max-width: 760px)
- transform: translateY(3.25px) rotate(45deg)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width: 760px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-68c513760685/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
