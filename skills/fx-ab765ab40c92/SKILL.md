---
name: fx-ab765ab40c92
description: "Recreate Staggered scent card scroll ascent from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Staggered scent card scroll ascent

Use the [implementation guide](../../documentation/fx-ab765ab40c92.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 464–524; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer. Target: `.scent-card`.

- Each scent card fromTo uses per-card scroll-trigger and scrub.8 to settle editorial card layout.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-ab765ab40c92/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
