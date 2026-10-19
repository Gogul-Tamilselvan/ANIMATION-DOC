---
name: fx-9f392293c2c9
description: "Recreate Journal image mask reveal from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Journal image mask reveal

Use the [implementation guide](../../documentation/fx-9f392293c2c9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 576–636; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll. Target: `.journal-picture`.

- Journal pictures fromTo with1.6s duration and independent ScrollTrigger.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-9f392293c2c9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
