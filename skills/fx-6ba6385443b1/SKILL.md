---
name: fx-6ba6385443b1
description: "Recreate Torn Edge · Torn Edge from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Torn Edge · Torn Edge

Use the [implementation guide](../../documentation/fx-6ba6385443b1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/paper/TornEdge.tsx) around lines 38–103; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- <filter id={fray} x="-4%" y="-40%" width="108%" height="180%" colorInterpolationFilters="sRGB">
- </filter>
- <filter id={blur} x="-4%" y="-40%" width="108%" height="180%">
- </filter>
- {/* The sheet above casts a soft shadow onto the sheet below. */}
- stroke="rgba(48, 42, 32, 0.20)"
- strokeWidth="9"
- transform={`translate(0 ${shadeShift})`}
- filter={`url(#${blur})`}
- <g filter={`url(#${fray})`}>
- stroke="#fffdf7"
- strokeWidth="4"
- strokeOpacity="0.95"
- transform={`translate(0 ${rimShift})`}

Keep the original WebGL / Three.js / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-6ba6385443b1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
