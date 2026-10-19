---
name: fx-b044a06cb53e
description: "Recreate Mobile menu state and hamburger morph from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Mobile menu state and hamburger morph

Use the [implementation guide](../../documentation/fx-b044a06cb53e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/app.js) around lines 30–40; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `.menu-toggle, .mobile-nav`.

- Menu button toggles hidden panel and aria-expanded; CSS rotates two strokes to X and fades/slides the panel. Escape, outside click, destination click and desktop breakpoint close it.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-b044a06cb53e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
