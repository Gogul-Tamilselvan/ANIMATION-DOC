---
name: fx-758deab318cc
description: "Recreate .mega-menu interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega-menu interaction

Use the [implementation guide](../../documentation/fx-758deab318cc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 109–117; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.mega-menu`.

- .mega-menu { position: absolute; top: calc(100% + 19px); left: -46px; width: 740px; display: grid; grid-template-columns: 1fr 1fr 230px; gap: 8px;
  padding: 12px; border-radius: 24px; background: #fff; color: #102d57; text-align: left;
  box-shadow: 0 40px 70px -24px rgb(12 52 116 / .45), 0 0 0 1px rgb(12 52 116 / .07);
  opacity: 0; visibility: hidden; transform: translateY(-10px) scale(.98); transform-origin: 90px 0;
  transition: opacity .2s, transform .4s var(--ease), visibility 0s .4s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-758deab318cc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
