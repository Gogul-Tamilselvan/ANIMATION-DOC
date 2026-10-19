---
name: fx-88e216211601
description: "Recreate Floating Butterfly · Floating Butterfly from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Floating Butterfly · Floating Butterfly

Use the [implementation guide](../../documentation/fx-88e216211601.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/FloatingButterfly.tsx) around lines 18–86; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const scrollY = useTransform(progress, [0, 1], [0, -90 - config.depth * 260])
- const pointerX = useTransform(pointer.x, (v) => v * config.depth * -38)
- const pointerY = useTransform(pointer.y, (v) => v * config.depth * -26)
- const opacity = useTransform(journey, (s) => resting * (1 - ramp(0.22, 0.5, s)))
- const times = Array.from({ length: steps }, (_, i) => i / (steps - 1))
- willChange: 'transform',
- initial={{ opacity: 0, scale: 0.7 }}
- animate={{ opacity: 1, scale: 1 }}
- transition={{ duration: 1.5, delay: config.enterDelay, ease: [0.22, 0.61, 0.24, 1] }}
- transition={{
- duration: config.duration,
- delay: config.delay,
- repeat: Infinity,
- ease: 'easeInOut',
- style={{ opacity }}
- {/* no drop-shadow: a filter on a continuously-transforming element

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-88e216211601/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
