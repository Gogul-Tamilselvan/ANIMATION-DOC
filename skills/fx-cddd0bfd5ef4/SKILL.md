---
name: fx-cddd0bfd5ef4
description: "Recreate @media (max width: $mobile Small) visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# @media (max width: $mobile Small) visual treatment

Use the [implementation guide](../../documentation/fx-cddd0bfd5ef4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/fullpage/fullpage.scss) around lines 72–80; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `@media (max-width: $mobileSmall)`.

- transform: translate(50%, 0);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-cddd0bfd5ef4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
