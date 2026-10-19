---
name: fx-2756d7255c08
description: "Recreate .menu a transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .menu a transition

Use the [implementation guide](../../documentation/fx-2756d7255c08.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/app.css) around lines 407–426; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.menu a`.

- filter: saturate(1.3) contrast(1.12) brightness(1.15)
- opacity: 0
- transform: translateY(26px)
- transition: opacity .4s ease, transform .55s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-2756d7255c08/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
