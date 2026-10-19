---
name: fx-922f9e06a200
description: "Recreate body::after visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# body::after visual treatment

Use the [implementation guide](../../documentation/fx-922f9e06a200.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/popup/popup.scss) around lines 1–13; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `body::after`.

- opacity: 0;
- transition: opacity 0.8s ease 0s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-922f9e06a200/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original popup has an empty content slot and no opener; a meaningful open/close demonstration requires consuming source markup.
