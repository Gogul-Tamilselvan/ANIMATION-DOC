---
name: fx-33eda4a55b4d
description: "Recreate .pf filters visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pf filters visual treatment

Use the [implementation guide](../../documentation/fx-33eda4a55b4d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/platform.css) around lines 130–131; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.pf-filters`.

- position:sticky;
top:150px;
display:grid;
gap:22px;
padding:24px;
background:var(--paper-2);
border:1px solid var(--line-2);
border-radius:18px;
max-height:calc(100vh - 170px);
overflow:auto

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-33eda4a55b4d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
