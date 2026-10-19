---
name: fx-f4909f7d9ad1
description: "Recreate .li-search interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .li-search interaction

Use the [implementation guide](../../documentation/fx-f4909f7d9ad1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 279–280; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.li-search`.

- .li-search { display: flex; align-items: center; gap: 8px; flex: 0 1 340px; height: 34px; margin: 0 auto; padding: 0 12px; border-radius: 11px; background: var(--s1); border: 1px solid var(--bd); color: var(--mu); transition: border-color .2s, box-shadow .2s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f4909f7d9ad1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
