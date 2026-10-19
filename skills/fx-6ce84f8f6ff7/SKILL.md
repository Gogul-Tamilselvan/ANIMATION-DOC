---
name: fx-6ce84f8f6ff7
description: "Recreate .ctas a transition from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .ctas a transition

Use the [implementation guide](../../documentation/fx-6ce84f8f6ff7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/app/page.module.css) around lines 73–85; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.ctas a`.

- transition: 0.2s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-6ce84f8f6ff7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Context unavailable: unused Next starter stylesheet has no original source consumer; main app/page.tsx does not import it.
