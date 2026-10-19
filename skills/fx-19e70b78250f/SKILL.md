---
name: fx-19e70b78250f
description: "Recreate Directional viewport reveal variants from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Directional viewport reveal variants

Use the [implementation guide](../../documentation/fx-19e70b78250f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/motion/Reveal.tsx) around lines 55–94; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / viewport / scroll according to component. 

- Reusable in-view reveal supports direction, distance, delay and once behavior.

Keep the original React / Framer Motion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-19e70b78250f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is isolated component verified (demo props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
