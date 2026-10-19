---
name: fx-e51e73175ff5
description: "Recreate Floating Card · Floating Card from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Floating Card · Floating Card

Use the [implementation guide](../../documentation/fx-e51e73175ff5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/FloatingCard.tsx) around lines 27–88; the excerpt alone may depend on its surrounding state.

Trigger: Pointer hover. 

- const scrollY = useTransform(progress, [0, 1], [0, -120 - config.depth * 220])
- const pointerX = useTransform(pointer.x, (v) => v * config.depth * -46)
- const pointerY = useTransform(pointer.y, (v) => v * config.depth * -30)
- willChange: 'transform',
- initial={{ opacity: 0, y: 26, scale: 0.94 }}
- animate={{ opacity: 1, y: 0, scale: 1 }}
- transition={{
- duration: 1.1,
- delay: config.enterDelay,
- ease: [0.22, 0.61, 0.24, 1],
- '--float-duration': `${config.duration}s`,
- '--float-delay': `${config.delay}s`,
- transition={{ type: 'spring', stiffness: 170, damping: 20 }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-e51e73175ff5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
