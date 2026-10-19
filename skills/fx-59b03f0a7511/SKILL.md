---
name: fx-59b03f0a7511
description: "Recreate Animated Portfolio · Animated Portfolio from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Portfolio · Animated Portfolio

Use the [implementation guide](../../documentation/fx-59b03f0a7511.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedPortfolio.tsx) around lines 45–146; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="inline-block will-change-transform"
- initial={{ opacity: 0, y: '0.085em', scale: 1.04, rotate: wobble[i], filter: 'blur(7px)' }}
- would leave every letter parked at opacity 0. */
- ? { opacity: 1, y: '0em', scale: 1, rotate: 0, filter: 'blur(0px)' }
- opacity: [0, 0.16, 0.16, 1],
- filter: ['blur(7px)', 'blur(3.5px)', 'blur(1.2px)', 'blur(0px)'],
- transition={
- ? { duration: 0 }
- duration: 0.92,
- delay: cue.word + i * cue.letterStagger,
- ease: ease.paper,

Keep the original Framer Motion / WebGL / Three.js / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-59b03f0a7511/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
