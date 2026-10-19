---
name: fx-f018c62e61e3
description: "Recreate .hero stage visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero stage visual treatment

Use the [implementation guide](../../documentation/fx-f018c62e61e3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/styles.css) around lines 6–6; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.hero-stage`.

- position:sticky;
top:0;
height:100svh;
min-height:660px;
overflow:hidden;
background:var(--red);
color:var(--cream)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f018c62e61e3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
