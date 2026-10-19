---
name: fx-3745a6f3af44
description: "Recreate .scent-card:hover .card-media img interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .scent-card:hover .card-media img interaction

Use the [implementation guide](../../documentation/fx-3745a6f3af44.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 235–238; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.scent-card:hover .card-media img`.

- .scent-card:hover .card-media img { transform: scale(1.14); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-3745a6f3af44/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
