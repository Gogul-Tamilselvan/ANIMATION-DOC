---
name: fx-2260404060b8
description: "Recreate Header and mobile overlay gold link interaction from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Header and mobile overlay gold link interaction

Use the [implementation guide](../../documentation/fx-2260404060b8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/layout/Header.tsx) around lines 1–208; the excerpt alone may depend on its surrounding state.

Trigger: Source state, hover/focus, or original component lifecycle. Target: `header`.

- Header menu control and mobile overlay navigation/social links transition ink to gold-light on hover; original hamburger and overlay choreography remain in same source component.

Keep the original React / Tailwind CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/interface-utility-motion/fx-2260404060b8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
