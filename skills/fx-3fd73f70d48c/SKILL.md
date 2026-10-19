---
name: fx-3fd73f70d48c
description: "Recreate //selection bounce effect // One definition drives the main menu and the experience section, so a // selection feels identical wherever it happens. Movement is in px rather // than em so a 96px nav link and a small card travel the same distance. anim bounce keyframes from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# //selection bounce effect // One definition drives the main menu and the experience section, so a // selection feels identical wherever it happens. Movement is in px rather // than em so a 96px nav link and a small card travel the same distance. anim bounce keyframes

Use the [implementation guide](../../documentation/fx-3fd73f70d48c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/styles/style.scss) around lines 309–329; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `//selection bounce effect

// One definition drives the main menu and the experience section, so a
// selection feels identical wherever it happens. Movement is in px rather
// than em so a 96px nav link and a small card travel the same distance.
@keyframes anim-bounce`.

- transform: translateY(0);
- transform: translateY(-7px);
- transform: translateY(2px);
- transform: translateY(0);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3fd73f70d48c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
