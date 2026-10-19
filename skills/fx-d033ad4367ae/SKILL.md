---
name: fx-d033ad4367ae
description: "Recreate Animated Face · Face Layers from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face · Face Layers

Use the [implementation guide](../../documentation/fx-d033ad4367ae.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/AnimatedFace.tsx) around lines 366–410; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- transition={{ duration: blink ? 0.075 : 0.22, ease: ease.ink }}
- style={{ transformOrigin: '50% 50%' }}
- animate={{ opacity: blink ? 1 : 0 }}
- transition={{ duration: blink ? 0.06 : 0.12, ease: ease.ink }}
- transition={{ duration: 0.32, ease: ease.paper }}
- style={{ transformOrigin: '50% 50%' }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-d033ad4367ae/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
