---
name: fx-615afeea108e
description: "Recreate .cursor ring transition from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cursor ring transition

Use the [implementation guide](../../documentation/fx-615afeea108e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 103–107; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.cursor__ring`.

- opacity: .42
- transition: width .6s var(--ease), height .6s var(--ease), margin .6s var(--ease), background-color .5s var(--ease), opacity .5s, border-color .5s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-615afeea108e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
