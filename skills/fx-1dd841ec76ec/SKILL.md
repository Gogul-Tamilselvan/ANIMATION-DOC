---
name: fx-1dd841ec76ec
description: "Recreate a.related-logo:hover img,a.related-logo:focus-visible img interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# a.related-logo:hover img,a.related-logo:focus-visible img interaction

Use the [implementation guide](../../documentation/fx-1dd841ec76ec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 56–56; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `a.related-logo:hover img,a.related-logo:focus-visible img`.

- a.related-logo:hover img,a.related-logo:focus-visible img { transform:translateY(-3px) scale(1.06) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-1dd841ec76ec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
