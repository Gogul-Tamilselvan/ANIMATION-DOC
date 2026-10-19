---
name: fx-0d3ca6938a47
description: "Recreate .folio floor visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .folio floor visual treatment

Use the [implementation guide](../../documentation/fx-0d3ca6938a47.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.css) around lines 63–76; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.folio__floor`.

- linear-gradient(to bottom, rgba(255,255,255,.020) 0%, rgba(0,0,0,0) 42%),
- radial-gradient(60% 100% at 40% 0%, rgba(150,10,18,.055) 0%, rgba(0,0,0,0) 70%);
- opacity:var(--enter,0);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0d3ca6938a47/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
