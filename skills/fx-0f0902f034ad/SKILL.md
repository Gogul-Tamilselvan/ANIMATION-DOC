---
name: fx-0f0902f034ad
description: "Recreate .tone-dark .or-explore:hover .or-circle interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .tone-dark .or-explore:hover .or-circle interaction

Use the [implementation guide](../../documentation/fx-0f0902f034ad.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section3.css) around lines 262–263; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.tone-dark .or-explore:hover .or-circle`.

- .tone-dark .or-explore:hover .or-circle { background: rgba(244, 232, 212, 0.12); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-0f0902f034ad/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
