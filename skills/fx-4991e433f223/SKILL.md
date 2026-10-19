---
name: fx-4991e433f223
description: "Recreate #siteHeader::before interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# #siteHeader::before interaction

Use the [implementation guide](../../documentation/fx-4991e433f223.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 80–94; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `#siteHeader::before`.

- #siteHeader::before { content: '';
  position: absolute;
  inset: -1px 0 -3.5vh 0;
  background: linear-gradient(180deg,
    rgba(242, 232, 215, 0.94) 0%,
    rgba(242, 232, 215, 0.78) 55%,
    rgba(242, 232, 215, 0) 100%);
  opacity: 0;
  transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-4991e433f223/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
