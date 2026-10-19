---
name: fx-abb0086949f9
description: "Recreate Intro Section · Intro Section from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Intro Section · Intro Section

Use the [implementation guide](../../documentation/fx-abb0086949f9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/intro/IntroSection.tsx) around lines 34–165; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- show: { transition: { delayChildren: reduced ? 0 : 0.05 } },
- hidden: { opacity: 0, y: 24 },
- opacity: 1,
- transition: reduced ? { duration: 0 } : { duration: 0.95, delay: i * 0.13, ease: ease.paper },
- * The artwork surfaces rather than arrives: opacity and a breath of scale,
- hidden: { opacity: 0, scale: 1.045 },
- opacity: 1,
- transition: reduced ? { duration: 0 } : { duration: 1.5, ease: ease.paper },
- hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
- opacity: 1,
- filter: 'blur(0px)',
- transition: reduced ? { duration: 0 } : { duration: 0.95, delay: 0.13, ease: ease.paper },

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-abb0086949f9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
