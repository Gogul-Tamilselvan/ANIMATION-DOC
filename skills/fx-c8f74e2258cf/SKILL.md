---
name: fx-c8f74e2258cf
description: "Recreate Scattered hero letter assembly from varasaree-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scattered hero letter assembly

Use the [implementation guide](../../documentation/fx-c8f74e2258cf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/varasaree-main/dist/motion.js) around lines 81–137; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / drag / pointer / load. Target: `.scene-index`.

- Four large letters converge from distinct viewport offsets in first.65s; projective ribbon intro settles.28–1.05s.

Keep the original JavaScript / CSS / matrix3d implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-c8f74e2258cf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
