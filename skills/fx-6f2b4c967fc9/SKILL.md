---
name: fx-6f2b4c967fc9
description: "Recreate .li-btn interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-btn interaction

Use the [implementation guide](../../documentation/fx-6f2b4c967fc9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 342–343; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-btn`.

- .li-btn { padding: 8px 13px; border-radius: 20px; font-size: 11.5px; font-weight: 600; background: var(--tx); color: #fff; transition: transform .2s, background .2s; white-space: nowrap }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6f2b4c967fc9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
