---
name: fx-28415cf57d5f
description: "Recreate Header-offset anchor navigation and scrollspy from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Header-offset anchor navigation and scrollspy

Use the [implementation guide](../../documentation/fx-28415cf57d5f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/scrollto/scrollto.js) around lines 1–114; the excerpt alone may depend on its surrounding state.

Trigger: Anchor click or watcher callback. Target: `[data-anim-scrollto]`.

- } else if (targetElement.classList.length) {
- for (let index = 0; index < targetElement.classList.length; index++) {
- const element = targetElement.classList[index]
- // navigatorActiveItem ? navigatorActiveItem.classList.remove('--navigator-active') : null;
- ? navigatorCurrentItem.classList.add('--navigator-active')
- ? navigatorCurrentItem.classList.remove('--navigator-active')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-28415cf57d5f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component rendered · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
