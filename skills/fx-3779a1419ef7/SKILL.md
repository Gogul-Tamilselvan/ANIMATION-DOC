---
name: fx-3779a1419ef7
description: "Recreate Experience — original sequence from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Experience — original sequence

Use the [implementation guide](../../documentation/fx-3779a1419ef7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Experience.tsx) around lines 1–112; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#collections`.

- Original authored Experience motion and interactions. Inspect the attached complete source, local imports and styles together.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3779a1419ef7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.
