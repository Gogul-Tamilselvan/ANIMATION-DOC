---
name: fx-e03b9c200369
description: "Recreate .sc-cta:hover .sc-cta-circle interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sc-cta:hover .sc-cta-circle interaction

Use the [implementation guide](../../documentation/fx-e03b9c200369.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section4.css) around lines 173–179; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.sc-cta:hover .sc-cta-circle`.

- .sc-cta:hover .sc-cta-circle { background: #73170F;
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(64, 12, 8, 0.38); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-e03b9c200369/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
