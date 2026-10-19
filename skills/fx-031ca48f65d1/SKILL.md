---
name: fx-031ca48f65d1
description: "Recreate :focus-visible interaction from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# :focus-visible interaction

Use the [implementation guide](../../documentation/fx-031ca48f65d1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/app/globals.css) around lines 69–75; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `:focus-visible`.

- :focus-visible { outline: none;
    box-shadow: 0 0 0 2px rgb(var(--background)), 0 0 0 4px rgb(var(--gold) / 0.75);
    border-radius: 4px; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-031ca48f65d1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
