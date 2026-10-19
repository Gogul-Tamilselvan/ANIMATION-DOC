---
name: fx-4756116ff6be
description: "Recreate Mission-complete floating frame and additive title glow from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Mission-complete floating frame and additive title glow

Use the [implementation guide](../../documentation/fx-4756116ff6be.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/footer-section.tsx) around lines 149–176; the excerpt alone may depend on its surrounding state.

Trigger: Ambient time. Target: `[data-footer="title-glow"]`.

- gsap.to(q('[data-footer="float"]'), {
- duration: 3.8,
- repeat: -1,
- yoyo: true,
- ease: "sine.inOut",
- gsap.to(q('[data-footer="title-glow"]'), {
- opacity: 0.85,
- duration: 2.6,
- repeat: -1,
- yoyo: true,
- ease: "sine.inOut",
- gsap.to(ray, {
- opacity: 0.5,
- duration: 9 + index * 3,
- repeat: -1,
- yoyo: true,
- ease: "sine.inOut",

Keep the original GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-4756116ff6be/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
