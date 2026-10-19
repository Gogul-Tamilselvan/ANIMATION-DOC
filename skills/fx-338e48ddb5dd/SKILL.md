---
name: fx-338e48ddb5dd
description: "Recreate .nav wordmark visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav wordmark visual treatment

Use the [implementation guide](../../documentation/fx-338e48ddb5dd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/nav.css) around lines 21–33; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.nav-wordmark`.

- text-transform: uppercase;
- background: linear-gradient(100deg, var(--parchment) 20%, var(--gold-bright) 50%, var(--parchment) 80%);
- -webkit-background-clip: text;
- background-clip: text;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-338e48ddb5dd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
