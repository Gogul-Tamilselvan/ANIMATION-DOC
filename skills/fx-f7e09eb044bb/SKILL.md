---
name: fx-f7e09eb044bb
description: "Recreate header interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# header interaction

Use the [implementation guide](../../documentation/fx-f7e09eb044bb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `header`.

- header { height:92px;position:sticky;top:0;background:#ffffffef;backdrop-filter:blur(16px);z-index:20;display:flex;align-items:center;padding:0 48px;gap:28px;border-bottom:1px solid transparent;transition:height .3s,border .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f7e09eb044bb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
