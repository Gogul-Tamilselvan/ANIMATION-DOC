---
name: fx-0bf7b49c2370
description: "Recreate .pf field input:focus,.pf input input:focus,.pf input textarea:focus,.pf review form textarea:focus,.pf composer textarea:focus interaction from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pf field input:focus,.pf input input:focus,.pf input textarea:focus,.pf review form textarea:focus,.pf composer textarea:focus interaction

Use the [implementation guide](../../documentation/fx-0bf7b49c2370.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/platform.css) around lines 36–37; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.pf-field input:focus,.pf-input input:focus,.pf-input textarea:focus,.pf-review-form textarea:focus,.pf-composer textarea:focus`.

- outline:none;
border-color:var(--ruby)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0bf7b49c2370/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
