---
name: fx-760509af7792
description: "Recreate Hero photograph zoom parallax from velora-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero photograph zoom parallax

Use the [implementation guide](../../documentation/fx-760509af7792.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-main/app/page.tsx) around lines 257–317; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer. Target: `.hero-photo`.

- Hero photo animates with scrub1.2 while hero copy and wordmark use separate.6/.8 scrub layers.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth/fx-760509af7792/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
