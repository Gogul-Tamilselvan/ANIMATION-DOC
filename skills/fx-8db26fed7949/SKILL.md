---
name: fx-8db26fed7949
description: "Recreate .jon cold visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .jon cold visual treatment

Use the [implementation guide](../../documentation/fx-8db26fed7949.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/jon.css) around lines 31–41; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.jon-cold`.

- radial-gradient(65% 50% at 50% -8%, rgba(140, 180, 224, 0.5), rgba(90, 120, 168, 0.14) 48%, transparent 74%),
- radial-gradient(80% 40% at 50% 108%, rgba(96, 138, 176, 0.28), transparent 70%);
- mix-blend-mode: screen;
- opacity: var(--jon-cold);
- will-change: opacity;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8db26fed7949/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
