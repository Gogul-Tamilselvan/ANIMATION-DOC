---
name: fx-b9273dcd890f
description: "Recreate .js .gjrs .gjrs tier[data rv], .js .gjrs:not(.is in) .gjrs tier[data rv], .js .gjrs.is in .gjrs tier[data rv], .js .gjrs.is in .gjrs tier[data rv]:hover, .js .gjrs.is in .gjrs tier[data rv]:focus within, .gjrs tier:hover, .gjrs tier:focus within transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjrs .gjrs tier[data rv], .js .gjrs:not(.is in) .gjrs tier[data rv], .js .gjrs.is in .gjrs tier[data rv], .js .gjrs.is in .gjrs tier[data rv]:hover, .js .gjrs.is in .gjrs tier[data rv]:focus within, .gjrs tier:hover, .gjrs tier:focus within transition

Use the [implementation guide](../../documentation/fx-b9273dcd890f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/scheme.css) around lines 303–312; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.js .gjrs .gjrs__tier[data-rv],
  .js .gjrs:not(.is-in) .gjrs__tier[data-rv],
  .js .gjrs.is-in .gjrs__tier[data-rv],
  .js .gjrs.is-in .gjrs__tier[data-rv]:hover,
  .js .gjrs.is-in .gjrs__tier[data-rv]:focus-within,
  .gjrs__tier:hover, .gjrs__tier:focus-within`.

- @media (prefers-reduced-motion: reduce)
- animation: none !important
- transform: none !important
- transition: opacity 0.6s ease !important

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (prefers-reduced-motion: reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-b9273dcd890f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
