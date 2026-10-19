---
name: fx-15252cad3b25
description: "Recreate .fin nav a visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .fin nav a visual treatment

Use the [implementation guide](../../documentation/fx-15252cad3b25.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/fin.css) around lines 186–201; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.fin__nav a`.

- text-transform:uppercase;
- opacity:var(--lk,0);
- transform:translate3d(calc(var(--mgx,0) * 1px),
- transition:color .35s ease, letter-spacing .45s cubic-bezier(.22,.61,.36,1);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-15252cad3b25/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
