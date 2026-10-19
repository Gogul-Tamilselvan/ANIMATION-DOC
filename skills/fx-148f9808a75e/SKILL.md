---
name: fx-148f9808a75e
description: "Recreate Gallery Section · Text Block from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Gallery Section · Text Block

Use the [implementation guide](../../documentation/fx-148f9808a75e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/GallerySection.tsx) around lines 103–126; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const opacity = useTransform(journey, (s) => ramp(centreS - 0.85, centreS - 0.45, s))
- const y = useTransform(opacity, (a) => (1 - a) * 24)
- <motion.div className={className} style={{ ...style, opacity, y }}>

Keep the original Framer Motion / WebGL / Three.js / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-148f9808a75e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
