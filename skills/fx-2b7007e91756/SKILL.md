---
name: fx-2b7007e91756
description: "Recreate .flare vert visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flare vert visual treatment

Use the [implementation guide](../../documentation/fx-2b7007e91756.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 80–87; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.flare-vert`.

- transform: translate(-50%, -50%) scaleY(0.1);
- background: linear-gradient(180deg, transparent 0%, rgba(244, 217, 141, 0.75) 50%, transparent 100%);
- box-shadow: 0 0 18px 2px rgba(233, 190, 106, 0.28);
- filter: blur(0.4px);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-2b7007e91756/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
