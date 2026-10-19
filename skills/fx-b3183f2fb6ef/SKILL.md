---
name: fx-b3183f2fb6ef
description: "Recreate .sh cta::before visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sh cta::before visual treatment

Use the [implementation guide](../../documentation/fx-b3183f2fb6ef.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 136–142; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.sh-cta::before`.

- background: linear-gradient(100deg, #C9A970, var(--s-gold) 55%, #A6884F);
- transform: scaleX(0);
- transform-origin: left center;
- transition: transform 0.55s var(--ease-io);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b3183f2fb6ef/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
