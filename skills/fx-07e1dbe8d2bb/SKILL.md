---
name: fx-07e1dbe8d2bb
description: "Recreate Spring scroll parallax wrapper from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Spring scroll parallax wrapper

Use the [implementation guide](../../documentation/fx-07e1dbe8d2bb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/motion/Parallax.tsx) around lines 22–39; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / viewport / scroll according to component. 

- Section scroll progress maps to positive and negative configurable speed with spring smoothing.

Keep the original React / Framer Motion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth/fx-07e1dbe8d2bb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is isolated component verified (demo props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
