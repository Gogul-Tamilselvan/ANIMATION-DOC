---
name: fx-2f6f57e00467
description: "Recreate Outside-click and Escape navigation panel state from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Outside-click and Escape navigation panel state

Use the [implementation guide](../../documentation/fx-2f6f57e00467.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/menu/menu.js) around lines 1–55; the excerpt alone may depend on its surrounding state.

Trigger: Menu click / outside click / Escape. Target: `[data-anim-menu]`.

- document.documentElement.setAttribute('data-anim-menu-open', '')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-2f6f57e00467/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Standalone legacy menu fragment lacks data-anim-menu-btn required by the current menu.js controller. Working current navigation is on the original main page.
