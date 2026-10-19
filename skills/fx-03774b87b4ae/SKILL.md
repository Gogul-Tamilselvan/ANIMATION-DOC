---
name: fx-03774b87b4ae
description: "Recreate Responsive height-animated show-more content from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Responsive height-animated show-more content

Use the [implementation guide](../../documentation/fx-03774b87b4ae.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/showmore/showmore.js) around lines 1–196; the excerpt alone may depend on its surrounding state.

Trigger: Show-more click / media breakpoint. Target: `[data-anim-showmore]`.

- slideUp,
- slideDown,
- slideToggle,
- slideUp(
- showMoreBlock.classList.contains('--showmore-active')
- slideDown(showMoreContent, 0, hiddenHeight)
- slideDown(showMoreContent, 0, hiddenHeight)
- showMoreContent.style.removeProperty('height')
- showMoreContent.style.height = `${hiddenHeight}px`
- if (!showMoreContent.classList.contains('--slide')) {
- showMoreBlock.classList.contains('--showmore-active')
- ? slideUp(showMoreContent, showMoreSpeed, hiddenHeight)
- : slideDown(showMoreContent, showMoreSpeed, hiddenHeight)
- showMoreBlock.classList.toggle('--showmore-active')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-03774b87b4ae/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original show-more content is empty and its button is hidden; no expandable content exists.
