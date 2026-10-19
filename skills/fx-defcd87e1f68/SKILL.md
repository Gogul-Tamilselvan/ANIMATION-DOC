---
name: fx-defcd87e1f68
description: "Recreate .swi interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .swi interaction

Use the [implementation guide](../../documentation/fx-defcd87e1f68.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 58–59; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.swi`.

- .swi { display:inline-block;transform:translateY(115%) rotate(4deg);transform-origin:0 100%;transition:transform 1.15s var(--ease) calc(var(--o,0s) + var(--i,0)*45ms) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-defcd87e1f68/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
