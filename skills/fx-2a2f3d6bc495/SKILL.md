---
name: fx-2a2f3d6bc495
description: "Recreate Directional header hide-show with idle delay from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Directional header hide-show with idle delay

Use the [implementation guide](../../documentation/fx-2a2f3d6bc495.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/header/plugins/scroll/scroll.js) around lines 1–58; the excerpt alone may depend on its surrounding state.

Trigger: Scroll direction / idle timeout. Target: `[data-anim-header-scroll]`.

- clearTimeout(timer)
- !header.classList.contains('--header-scroll')
- ? header.classList.add('--header-scroll')
- header.classList.contains('--header-show')
- ? header.classList.remove('--header-show')
- !header.classList.contains('--header-show')
- ? header.classList.add('--header-show')
- timer = setTimeout(() => {
- !header.classList.contains('--header-show')
- ? header.classList.add('--header-show')
- header.classList.contains('--header-scroll')
- ? header.classList.remove('--header-scroll')
- header.classList.contains('--header-show')
- ? header.classList.remove('--header-show')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-2a2f3d6bc495/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
