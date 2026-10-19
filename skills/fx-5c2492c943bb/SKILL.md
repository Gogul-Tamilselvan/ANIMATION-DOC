---
name: fx-5c2492c943bb
description: "Recreate Persistent system/time-based light-dark theme switch from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Persistent system/time-based light-dark theme switch

Use the [implementation guide](../../documentation/fx-5c2492c943bb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/darklite/darklite.js) around lines 1–90; the excerpt alone may depend on its surrounding state.

Trigger: Theme/reset click or system color-scheme change. Target: `[data-anim-darklite-set]`.

- htmlBlock.setAttribute(
- htmlBlock.setAttribute(`data-anim-darklite-${newTheme}`, '')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5c2492c943bb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: No standalone source HTML fragment or authored consuming markup is available for this module. Primary-page usage, when present, remains separate.
