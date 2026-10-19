---
name: fx-b6b48d7e0d4e
description: "Recreate .search panel visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .search panel visual treatment

Use the [implementation guide](../../documentation/fx-b6b48d7e0d4e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 447–460; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.search-panel`.

- background: linear-gradient(180deg, rgba(15, 27, 18, 0.985), rgba(11, 21, 14, 0.99));
- backdrop-filter: blur(18px);
- -webkit-backdrop-filter: blur(18px);
- box-shadow: 0 30px 70px rgba(4, 10, 6, 0.5);
- clip-path: inset(0 0 100% 0);
- transition: clip-path 0.45s var(--ease-io), visibility 0.45s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-b6b48d7e0d4e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
