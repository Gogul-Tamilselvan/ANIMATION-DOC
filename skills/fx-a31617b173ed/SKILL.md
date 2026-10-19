---
name: fx-a31617b173ed
description: "Recreate .is header .hdr mark, .is header .hdr div, .is header .hdr roles, .is header .hdr nav li, .is header .hdr meta transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is header .hdr mark, .is header .hdr div, .is header .hdr roles, .is header .hdr nav li, .is header .hdr meta transition

Use the [implementation guide](../../documentation/fx-a31617b173ed.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/app.css) around lines 235–243; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.is-header .hdr__mark,
.is-header .hdr__div,
.is-header .hdr__roles,
.is-header .hdr__nav li,
.is-header .hdr__meta`.

- opacity: 1
- transform: none
- transition: opacity .7s var(--ease-out), transform .8s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-a31617b173ed/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
