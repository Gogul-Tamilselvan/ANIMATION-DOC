---
name: fx-c4765761d1c3
description: "Recreate .menu interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .menu interaction

Use the [implementation guide](../../documentation/fx-c4765761d1c3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 937–960; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.menu`.

- .menu { position: absolute;
  top: calc(100% - clamp(6px, 1vh, 12px));
  right: clamp(18px, 3.1vw, 48px);
  min-width: 190px;
  padding: 18px 24px;
  display: grid;
  gap: 14px;
  border: 1px solid rgba(233, 228, 216, .12);
  border-radius: 4px 4px 18px 18px / 4px 4px 22px 22px;
  background: rgba(6, 9, 16, .72);
  box-shadow: 0 24px 48px -20px rgba(0, 0, 0, .85);
  opacity: 0;
  visibility: hidden;
  transform: translate3d(0, -8px, 0);
  transform-origin: 100% 0;
  pointer-events: none;
  transition:
    opacity 400ms ease,
    transform 460ms cubic-bezier(.16, .8, .26, 1),
    visibility 0s linear 400ms; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c4765761d1c3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
