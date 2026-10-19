---
name: fx-37c155733ffc
description: "Recreate #uni Film transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# #uni Film transition

Use the [implementation guide](../../documentation/fx-37c155733ffc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/universe.css) around lines 31–43; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `#uniFilm`.

- opacity: 0
- transform: scale(1.045)
- transition: opacity 1.9s var(--ease-out), transform 3.2s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-37c155733ffc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
