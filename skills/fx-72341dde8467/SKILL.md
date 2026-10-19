---
name: fx-72341dde8467
description: "Recreate .g card:hover .g card in, .g card:focus visible .g card in state interaction from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .g card:hover .g card in, .g card:focus visible .g card in state interaction

Use the [implementation guide](../../documentation/fx-72341dde8467.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/projects.css) around lines 85–89; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.g-card:hover .g-card__in,
.g-card:focus-visible .g-card__in`.

- transform: translateZ(30px) scale(1.022)
- filter: brightness(1.12) drop-shadow(0 10px 34px var(--tint, rgba(255, 140, 60, 0.4)))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-72341dde8467/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
