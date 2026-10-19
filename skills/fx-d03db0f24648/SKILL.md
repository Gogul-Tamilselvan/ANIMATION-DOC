---
name: fx-d03db0f24648
description: "Recreate Ribbon-to-editorial hero unfold from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Ribbon-to-editorial hero unfold

Use the [implementation guide](../../documentation/fx-d03db0f24648.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/motion.js) around lines 62–122; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / drag / pointer / load. Target: `.scene-index`.

- Hero progress.14–.82 morphs selected quad to rectangular editorial photo while other cards scatter outward; title fades.05–.35 and spread rises60px.49–.9.

Keep the original JavaScript / CSS / matrix3d implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-d03db0f24648/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
