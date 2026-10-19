---
name: fx-1211d4bb8f6f
description: "Recreate Manifesto scroll line illumination from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Manifesto scroll line illumination

Use the [implementation guide](../../documentation/fx-1211d4bb8f6f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/components/nature/useNatureMotion.ts) around lines 31–45; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer. Target: `.manifesto-line`.

- Line opacity.22→1 stagger.2 scrub1 across top68% to bottom68%.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-1211d4bb8f6f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
