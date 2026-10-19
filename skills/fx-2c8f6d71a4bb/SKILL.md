---
name: fx-2c8f6d71a4bb
description: "Recreate .mobile-menu interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mobile-menu interaction

Use the [implementation guide](../../documentation/fx-2c8f6d71a4bb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 176–178; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.mobile-menu`.

- .mobile-menu { position: fixed; inset: 0; z-index: 55; display: flex; flex-direction: column; justify-content: space-between; gap: 30px; padding: 104px 24px 28px; overflow-y: auto; background: radial-gradient(90% 50% at 100% 0, #1b3fc7 0, transparent 70%), #081a3d; color: #fff; clip-path: circle(0 at calc(100% - 46px) 44px); transition: clip-path .75s var(--ease); visibility: hidden }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-2c8f6d71a4bb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
