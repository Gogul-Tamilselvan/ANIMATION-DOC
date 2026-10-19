---
name: fx-e604d3188e87
description: "Recreate Smooth Scroll — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Smooth Scroll — original sequence

Use the [implementation guide](../../documentation/fx-e604d3188e87.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/ui/SmoothScroll.tsx) around lines 1–60; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Weighted scrolling. The whole conceit of the site is that you are handling paper, and paper has mass — a native wheel jump undoes that in one gesture. Off entirely under prefers-reduced-motion, where the native scroll is the correct behaviour rather than a compromise.
- duration: 1.05,
- lenis.scrollTo(target as HTMLElement, { duration: 1.6 })

Keep the original React / Lenis / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-e604d3188e87/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
