---
name: fx-0135efa81a3e
description: "Recreate .hero cta::before visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero cta::before visual treatment

Use the [implementation guide](../../documentation/fx-0135efa81a3e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/hero.css) around lines 151–161; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hero-cta::before`.

- background: linear-gradient(100deg, rgba(201, 163, 95, 0.96), rgba(232, 164, 77, 0.96));
- transform: scaleX(0);
- transform-origin: left center;
- transition: transform 0.55s var(--ease-out);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0135efa81a3e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
