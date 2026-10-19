---
name: fx-8fce8360f732
description: "Recreate Responsive mobile header navigation toggle from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# Responsive mobile header navigation toggle

Use the [implementation guide](../../documentation/fx-8fce8360f732.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/platform.js) around lines 898–901; the excerpt alone may depend on its surrounding state.

Trigger: Click / keyboard / responsive state. Target: `.hs-menu-toggle`.

- const menu = $('.hs-menu-toggle');
- menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); $('#site-header').classList.toggle('nav-open', open); });
- $('.hs-nav')?.addEventListener('click', event => { if (event.target.closest('a')) { menu?.setAttribute('aria-expanded', 'false'); $('#site-header').classList.remove('nav-open'); } });

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-8fce8360f732/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
