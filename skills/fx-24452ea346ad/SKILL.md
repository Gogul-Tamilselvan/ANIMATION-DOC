---
name: fx-24452ea346ad
description: "Recreate Irregular illustrated face blinking from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Irregular illustrated face blinking

Use the [implementation guide](../../documentation/fx-24452ea346ad.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/AnimatedFace.tsx) around lines 41–71; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Eyes shut for78ms and reopen over130ms; random3.2–7.8s cadence sometimes doubles22%; eyelid scaleY .05 while blink and .84 during smile.

Keep the original React / Framer Motion / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-24452ea346ad/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
