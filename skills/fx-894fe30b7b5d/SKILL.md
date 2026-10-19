---
name: fx-894fe30b7b5d
description: "Recreate zoom · set Styles from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# zoom · set Styles

Use the [implementation guide](../../documentation/fx-894fe30b7b5d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/zoom/zoom.js) around lines 60–74; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. Target: `[data-anim-zoom]`.

- transform: translate(-${mousePos.left}%,-${mousePos.top}%);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-894fe30b7b5d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original HTML fragment is empty; a visual preview would require inventing consuming markup/content.
