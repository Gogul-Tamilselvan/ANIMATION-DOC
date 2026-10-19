---
name: fx-6491d0aa6105
description: "Recreate Isotope filtered masonry relayout from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Isotope filtered masonry relayout

Use the [implementation guide](../../documentation/fx-6491d0aa6105.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/masonry/masonry.js) around lines 1–51; the excerpt alone may depend on its surrounding state.

Trigger: Filter click. Target: `[data-anim-masonry]`.

- ? isotopeItems.arrange({ filter: `` })
- : isotopeItems.arrange({
- filterActiveItem.classList.remove('--active')
- filterItem.classList.add('--active')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-6491d0aa6105/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original filter click reads [data-anim-masonry-filter-link].--active, but no link in source fragment has --active. Its null.classList access throws; initial Isotope layout renders.
