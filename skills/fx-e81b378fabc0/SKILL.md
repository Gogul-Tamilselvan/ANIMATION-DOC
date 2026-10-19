---
name: fx-e81b378fabc0
description: "Recreate Tooltip opacity fade and spring-like inertia timing from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Tooltip opacity fade and spring-like inertia timing

Use the [implementation guide](../../documentation/fx-e81b378fabc0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/tippy/tippy.scss) around lines 1–74; the excerpt alone may depend on its surrounding state.

Trigger: Tooltip show/hide. Target: `.tippy-box`.

- .tippy-box[data-animation="fade"][data-state="hidden"] {
- opacity: 0;
- max-width: calc(100vw - 10px);
- border-radius: 4px;
- line-height: 1.4;
- transition-property: transform, visibility, opacity;
- border-width: 8px 8px 0;
- transform-origin: center top;
- border-width: 0 8px 8px;
- transform-origin: center bottom;
- border-width: 8px 0 8px 8px;
- transform-origin: center left;
- border-width: 8px 8px 8px 0;
- transform-origin: center right;
- transition-timing-function: cubic-bezier(0.54, 1.5, 0.38, 1.11);
- width: 16px;
- height: 16px;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e81b378fabc0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: No standalone source HTML fragment or authored consuming markup is available for this module. Primary-page usage, when present, remains separate.
