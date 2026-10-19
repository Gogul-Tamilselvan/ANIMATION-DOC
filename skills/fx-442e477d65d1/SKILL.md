---
name: fx-442e477d65d1
description: "Recreate .conversation-card interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .conversation-card interaction

Use the [implementation guide](../../documentation/fx-442e477d65d1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 5–5; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.conversation-card`.

- .conversation-card { position:absolute;right:6%;top:25%;width:300px;border-radius:17px;overflow:hidden;background:#fcfcfc;box-shadow:0 22px 70px #101f3033;transform:rotate(3deg);transition:transform .65s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-442e477d65d1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
