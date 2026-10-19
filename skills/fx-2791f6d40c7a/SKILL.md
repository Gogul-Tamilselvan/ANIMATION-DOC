---
name: fx-2791f6d40c7a
description: "Recreate Nature section viewport reveal from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Nature section viewport reveal

Use the [implementation guide](../../documentation/fx-2791f6d40c7a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/components/nature/useNatureMotion.ts) around lines 30–45; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer. Target: `.reveal`.

- Opacity0/y42→1/y0 duration1.1 power3.out from top91% once.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-2791f6d40c7a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
