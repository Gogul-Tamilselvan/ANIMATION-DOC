---
name: fx-a6c64c997931
description: "Recreate Footer gold link leaders and back-to-top arrow from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Footer gold link leaders and back-to-top arrow

Use the [implementation guide](../../documentation/fx-a6c64c997931.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/layout/Footer.tsx) around lines 1–157; the excerpt alone may depend on its surrounding state.

Trigger: Source state, hover/focus, or original component lifecycle. Target: `footer`.

- Navigation/social links transition muted ink to gold-light300ms; companion line grows width0→1rem over400ms luxury ease. Back-to-top arrow translatesY-1 over400ms while clicking uses original smooth-scroll controller.

Keep the original React / Tailwind CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/interface-utility-motion/fx-a6c64c997931/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
