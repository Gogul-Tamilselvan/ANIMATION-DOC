---
name: fx-cf7b51a46745
description: "Recreate Moments Section · Moments Section from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Moments Section · Moments Section

Use the [implementation guide](../../documentation/fx-cf7b51a46745.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/MomentsSection.tsx) around lines 148–209; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const top = useTransform(scrollYProgress, (q) => Math.max(0, vh - q * (vh + RUNWAY * vh)))
- const copyOpacity = useTransform(journey, (p) => ramp(COPY[0], COPY[1], p))
- const copyY = useTransform(journey, (p) => (1 - ramp(COPY[0], COPY[1], p)) * 26)
- style={{ top: `${head.kickerCy}%`, opacity: copyOpacity, y: copyY }}
- style={{ top: `${head.cy}%`, opacity: copyOpacity, y: copyY }}
- style={{ top: `${head.ruleCy}%`, opacity: copyOpacity, y: copyY }}

Keep the original Framer Motion / Canvas 2D / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-cf7b51a46745/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
