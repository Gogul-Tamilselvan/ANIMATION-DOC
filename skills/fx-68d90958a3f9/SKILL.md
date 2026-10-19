---
name: fx-68d90958a3f9
description: "Recreate World landscape vertical parallax from velora-main using the preserved source implementation. Use when this exact effect is requested."
---

# World landscape vertical parallax

Use the [implementation guide](../../documentation/fx-68d90958a3f9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-main/app/page.tsx) around lines 359–444; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.world-image img`.

- World photo yPercent-10→10 with scale1.15, scrub1 from top-bottom to bottom-top.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth/fx-68d90958a3f9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
