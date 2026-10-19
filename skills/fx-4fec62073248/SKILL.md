---
name: fx-4fec62073248
description: "Recreate Screen Section · Curved Screen from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Screen Section · Curved Screen

Use the [implementation guide](../../documentation/fx-4fec62073248.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ScreenSection.tsx) around lines 383–456; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const arrival = useTransform(journey, (s) => ramp(section.pin - 1.1, section.pin + 0.25, s))
- const arc = useTransform(
- const rotateX = useTransform(arrival, (a) => (1 - a) * 5)
- const opacity = useTransform(journey, (s) => ramp(section.pin - 1.4, section.pin - 0.6, s))
- style={{ position: 'absolute', width: 2, height: 2, opacity: 0, pointerEvents: 'none' }}
- <motion.div className="h-full w-full" style={{ perspective: `${CURVE.perspective}px`, opacity }}>
- style={{ rotateX, transformStyle: 'preserve-3d' }}
- {Array.from({ length: segments }, (_, i) => (

Keep the original Framer Motion / Canvas 2D / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-4fec62073248/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
