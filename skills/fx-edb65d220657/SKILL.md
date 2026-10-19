---
name: fx-edb65d220657
description: "Recreate Lenis perfume editorial scrolling from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lenis perfume editorial scrolling

Use the [implementation guide](../../documentation/fx-edb65d220657.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 407–467; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer. Target: `.hero-photo`.

- Lenis duration1.05 coordinates GSAP ticker/ScrollTrigger; cleanup removes ticker and destroys instance.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-edb65d220657/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
