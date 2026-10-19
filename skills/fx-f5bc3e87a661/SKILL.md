---
name: fx-f5bc3e87a661
description: "Recreate Hidden 3D selected-work dolly chapter from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hidden 3D selected-work dolly chapter

Use the [implementation guide](../../documentation/fx-f5bc3e87a661.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/script.js) around lines 650–710; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click according to scene. Target: `.wk`.

- Fixed overlay uses an internal scroller to dolly through full-screen glass stages: intro, projects, outro; reversible scrub.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-f5bc3e87a661/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
