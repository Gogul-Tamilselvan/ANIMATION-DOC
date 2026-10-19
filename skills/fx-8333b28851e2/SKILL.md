---
name: fx-8333b28851e2
description: "Recreate #footer visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# #footer visual treatment

Use the [implementation guide](../../documentation/fx-8333b28851e2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 1779–1792; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `#footer`.

- radial-gradient(46% 30% at 8% 0%, rgba(80, 110, 70, 0.25), transparent 60%),
- radial-gradient(40% 26% at 94% 2%, rgba(150, 140, 90, 0.12), transparent 60%),
- linear-gradient(178deg, #24391f 0%, var(--g-footer) 40%, #141f12 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8333b28851e2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
