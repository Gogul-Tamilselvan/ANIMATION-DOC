---
name: fx-715de8c712fe
description: "Recreate Lenis smooth scroll transport from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lenis smooth scroll transport

Use the [implementation guide](../../documentation/fx-715de8c712fe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/providers/SmoothScrollProvider.tsx) around lines 30–90; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / viewport / scroll according to component. 

- RAF advances Lenis and context exposes scroll controller; reduced motion changes smooth behavior.

Keep the original React / Framer Motion / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-715de8c712fe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
