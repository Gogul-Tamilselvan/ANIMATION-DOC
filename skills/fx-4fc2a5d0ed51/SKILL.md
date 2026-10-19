---
name: fx-4fc2a5d0ed51
description: "Recreate [data anim popup body] visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# [data anim popup body] visual treatment

Use the [implementation guide](../../documentation/fx-4fc2a5d0ed51.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/popup/popup.scss) around lines 48–60; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `[data-anim-popup-body]`.

- transform: scale(0);
- transition:
- transform 0.3s ease 0s,
- visibility 0.3s ease 0s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-4fc2a5d0ed51/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original popup has an empty content slot and no opener; a meaningful open/close demonstration requires consuming source markup.
