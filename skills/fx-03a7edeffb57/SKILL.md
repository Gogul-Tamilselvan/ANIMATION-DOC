---
name: fx-03a7edeffb57
description: "Recreate Butterfly Stream · Flyer from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Butterfly Stream · Flyer

Use the [implementation guide](../../documentation/fx-03a7edeffb57.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ButterflyStream.tsx) around lines 58–116; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const combined = useTransform([journey, drift], ([s, d]: number[]) => ({ s, d }))
- const x = useTransform(combined, ({ s, d }) => streamPoint(flyer.t, s, vw, vh, flyer, d).x)
- const y = useTransform(combined, ({ s, d }) => streamPoint(flyer.t, s, vw, vh, flyer, d).y)
- const rotate = useTransform(combined, ({ s, d }) => {
- return heading + Math.sin(d * 9 + flyer.spin) * flyer.wobble
- const opacity = useTransform(journey, (s) => {
- const width = useTransform(journey, (s) => flyer.size * scale * streamScale(s, flyer.prominence))
- <motion.div className="absolute top-0 left-0" style={{ x, y, opacity }}>
- * scrolls beneath it. ONE animation-frame subscription drives the shared
- * never went away. Butterfly sprites carry no filters and their wing-beat is
- * twenty transform updates per frame and nothing else.

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-03a7edeffb57/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
