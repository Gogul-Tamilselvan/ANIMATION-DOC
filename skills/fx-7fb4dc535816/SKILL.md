---
name: fx-7fb4dc535816
description: "Recreate .channel-tabs button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .channel-tabs button interaction

Use the [implementation guide](../../documentation/fx-7fb4dc535816.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 5–5; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.channel-tabs button`.

- .channel-tabs button { display:flex;align-items:center;gap:9px;padding:11px 18px;border:1px solid transparent;font-size:11px;border-radius:30px;transition:background .3s,border-color .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7fb4dc535816/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
