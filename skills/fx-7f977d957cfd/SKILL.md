---
name: fx-7f977d957cfd
description: "Recreate .gallery deck.is hot .g card:not(:hover):not(:focus visible) .g card in state interaction from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gallery deck.is hot .g card:not(:hover):not(:focus visible) .g card in state interaction

Use the [implementation guide](../../documentation/fx-7f977d957cfd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/projects.css) around lines 93–96; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gallery__deck.is-hot .g-card:not(:hover):not(:focus-visible) .g-card__in`.

- transform: translateZ(-12px) scale(0.992)
- filter: brightness(0.9)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-7f977d957cfd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
