---
name: fx-d76c6826068e
description: "Recreate FadeIn authored instance at ContactSection.tsx:37 from Portfolio2-main using the preserved source implementation. Use when this exact effect is requested."
---

# FadeIn authored instance at ContactSection.tsx:37

Use the [implementation guide](../../documentation/fx-d76c6826068e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Portfolio2-main/src/sections/ContactSection.tsx) around lines 37–37; the excerpt alone may depend on its surrounding state.

Trigger: Shared component trigger. 

- <FadeIn delay={0.4} y={20} className="mt-10 sm:mt-12">

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-d76c6826068e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
