---
name: fx-2f13953d399e
description: "Recreate .stage-tabs button interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .stage-tabs button interaction

Use the [implementation guide](../../documentation/fx-2f13953d399e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.stage-tabs button`.

- .stage-tabs button { padding:18px 0;display:flex;align-items:center;gap:15px;text-align:left;font-size:12px;border-bottom:2px solid transparent;margin-bottom:-1px;color:var(--muted);transition:color .3s,border-color .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-2f13953d399e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
