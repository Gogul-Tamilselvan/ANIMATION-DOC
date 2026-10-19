---
name: fx-bbf295e9c057
description: "Recreate preload veil · Preload Veil from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# preload veil · Preload Veil

Use the [implementation guide](../../documentation/fx-bbf295e9c057.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/preload-veil.tsx) around lines 14–61; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- const tween = gsap.to(veil, {
- duration: 0.7,
- delay: 0.15,
- ease: EASE.inOut,
- <span className="animate-veil-scan absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />

Keep the original GSAP / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-bbf295e9c057/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
