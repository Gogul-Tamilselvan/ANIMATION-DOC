---
name: fx-cc0cc71b8f1a
description: "Recreate .brand-word b interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .brand-word b interaction

Use the [implementation guide](../../documentation/fx-cc0cc71b8f1a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 96–97; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.brand-word b`.

- .brand-word b { align-self: center; margin-left: 5px; padding: 3px 6px 4px; border-radius: 7px; font-size: 10.5px; font-weight: 700; letter-spacing: .02em; color: #fff; background: linear-gradient(100deg, #1b3fc7, #5ca3ff); position: relative; overflow: hidden; transition: box-shadow .4s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-cc0cc71b8f1a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
