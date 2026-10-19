---
name: fx-b897cd73059f
description: "Recreate Masked perfume typography line rise from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Masked perfume typography line rise

Use the [implementation guide](../../documentation/fx-b897cd73059f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 480–540; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer. Target: `.reveal-line`.

- Masked reveal lines translate upward over1.2s with scroll-trigger entry.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-b897cd73059f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
