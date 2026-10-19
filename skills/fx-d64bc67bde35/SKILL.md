---
name: fx-d64bc67bde35
description: "Recreate .flare line visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flare line visual treatment

Use the [implementation guide](../../documentation/fx-d64bc67bde35.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 73–80; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.flare-line`.

- transform: translate(-50%, -50%) scaleX(0.12);
- background: linear-gradient(90deg, transparent 0%, rgba(233, 190, 106, 0.35) 22%, #f4d98d 50%, rgba(233, 190, 106, 0.35) 78%, transparent 100%);
- box-shadow: 0 0 22px 3px rgba(233, 190, 106, 0.35);
- filter: blur(0.4px);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d64bc67bde35/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
