---
name: fx-ad449614bd7b
description: "Recreate .workflow-node interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .workflow-node interaction

Use the [implementation guide](../../documentation/fx-ad449614bd7b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 10–10; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.workflow-node`.

- .workflow-node { border:1px solid #c7d7cc;background:#fff;border-radius:9px;display:flex;align-items:center;gap:12px;padding:14px 16px;width:260px;position:relative;transition:border-color .4s,box-shadow .4s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ad449614bd7b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
