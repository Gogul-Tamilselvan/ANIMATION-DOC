---
name: fx-9577e7ece4e1
description: "Recreate .cta:hover, .theme-btn:active, .notif-close:hover interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cta:hover, .theme-btn:active, .notif-close:hover interaction

Use the [implementation guide](../../documentation/fx-9577e7ece4e1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 797–798; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.cta:hover, .theme-btn:active, .notif-close:hover`.

- .cta:hover, .theme-btn:active, .notif-close:hover { transform: none; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-9577e7ece4e1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
