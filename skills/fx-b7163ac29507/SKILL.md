---
name: fx-b7163ac29507
description: "Recreate .primary-button interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .primary-button interaction

Use the [implementation guide](../../documentation/fx-b7163ac29507.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.primary-button`.

- .primary-button { background:var(--ink);color:#fff;border:1px solid var(--ink);width:100%;padding:17px 20px;display:flex;justify-content:space-between;align-items:center;font-size:11px;transition:background .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b7163ac29507/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
