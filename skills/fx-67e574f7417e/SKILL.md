---
name: fx-67e574f7417e
description: "Recreate Palm crown bloom and logo flight curtain from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Palm crown bloom and logo flight curtain

Use the [implementation guide](../../documentation/fx-67e574f7417e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/intro.tsx) around lines 126–173; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click. Target: `.intro-crown`.

- Fronds fan with1.4s back.out(1.2) center stagger; crown rotates, word/coconut fly to header with360 rotation while circle clip collapses to header location.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-67e574f7417e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
