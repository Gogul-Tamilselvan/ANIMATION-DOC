---
name: fx-40b58e35a9d5
description: "Recreate Pinned horizontal perfume moments rail from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pinned horizontal perfume moments rail

Use the [implementation guide](../../documentation/fx-40b58e35a9d5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 521–581; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll. Target: `.moments`.

- Track translates across computed overflow with pin/scrub1; each image receives containerAnimation parallax and progress line fills onUpdate.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-40b58e35a9d5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
