---
name: fx-3fae282d6b61
description: "Recreate Coconut impact ballistic droplets from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Coconut impact ballistic droplets

Use the [implementation guide](../../documentation/fx-3fae282d6b61.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/intro.tsx) around lines 120–173; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click. Target: `.intro-crown`.

- Each drop x expands.8s, rises.34s then falls.5s and fades/scales.25s, synchronized to impact.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-3fae282d6b61/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
