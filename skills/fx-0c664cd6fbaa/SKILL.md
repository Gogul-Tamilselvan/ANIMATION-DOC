---
name: fx-0c664cd6fbaa
description: "Recreate Selectable fractional star rating from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Selectable fractional star rating

Use the [implementation guide](../../documentation/fx-0c664cd6fbaa.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/forms/rating/rating.js) around lines 1–84; the excerpt alone may depend on its surrounding state.

Trigger: Rating radio click. Target: `[data-anim-rating]`.

- ratingItem.classList.remove('rating__item--active')
- ratingItem.classList.add('rating__item--active')
- `<span style="width:${resultPartItem * 100}%"></span>`

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0c664cd6fbaa/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
