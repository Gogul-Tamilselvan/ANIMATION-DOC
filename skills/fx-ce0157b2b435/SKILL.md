---
name: fx-ce0157b2b435
description: "Recreate Smooth branded pointer from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Smooth branded pointer

Use the [implementation guide](../../documentation/fx-ce0157b2b435.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 291–351; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll. 

- GSAP quickTo x/y duration.45 power3 follows pointer and state changes.

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-ce0157b2b435/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
