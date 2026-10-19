---
name: fx-c003d823a7db
description: "Recreate .au orna visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au orna visual treatment

Use the [implementation guide](../../documentation/fx-c003d823a7db.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 428–435; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-orna`.

- background: linear-gradient(90deg, transparent, rgba(184, 154, 98, 0.6) 22%, rgba(184, 154, 98, 0.6) 78%, transparent);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-c003d823a7db/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
