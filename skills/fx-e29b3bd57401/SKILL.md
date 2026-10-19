---
name: fx-e29b3bd57401
description: "Recreate .js .gjws .gjws card[data rv], .js .gjws:not(.is in) .gjws card[data rv], .js .gjws.is in .gjws card[data rv], .js .gjws.is in .gjws card[data rv]:hover, .js .gjws.is in .gjws card[data rv]:focus within, .gjws card:hover, .gjws card:focus within transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjws .gjws card[data rv], .js .gjws:not(.is in) .gjws card[data rv], .js .gjws.is in .gjws card[data rv], .js .gjws.is in .gjws card[data rv]:hover, .js .gjws.is in .gjws card[data rv]:focus within, .gjws card:hover, .gjws card:focus within transition

Use the [implementation guide](../../documentation/fx-e29b3bd57401.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/weight-scheme.css) around lines 210–219; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.js .gjws .gjws__card[data-rv],
  .js .gjws:not(.is-in) .gjws__card[data-rv],
  .js .gjws.is-in .gjws__card[data-rv],
  .js .gjws.is-in .gjws__card[data-rv]:hover,
  .js .gjws.is-in .gjws__card[data-rv]:focus-within,
  .gjws__card:hover, .gjws__card:focus-within`.

- @media (prefers-reduced-motion: reduce)
- animation: none !important
- transform: none !important
- transition: opacity 0.6s ease !important

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (prefers-reduced-motion: reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-e29b3bd57401/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
