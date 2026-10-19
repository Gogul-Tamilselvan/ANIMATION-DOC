---
name: fx-f8f09ba94870
description: "Recreate Reel Section · Reel Section from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reel Section · Reel Section

Use the [implementation guide](../../documentation/fx-f8f09ba94870.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ReelSection.tsx) around lines 158–198; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const loop = useTransform(journey, (s) => Math.max(0, s - REEL.loopFrom) * REEL.loopsPerVh)
- /* The arcs ease in as the section rises, so nothing snaps into place. */
- const opacity = useTransform(journey, (s) => ramp(REEL.loopFrom - 0.35, REEL.loopFrom + 0.15, s))
- const markIn = useTransform(journey, (s) => ramp(3.2, 3.55, s) - ramp(5.7, 6.0, s))
- style={{ opacity }}
- style={{ opacity: markIn }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f8f09ba94870/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
