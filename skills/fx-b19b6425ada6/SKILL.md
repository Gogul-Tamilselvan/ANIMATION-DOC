---
name: fx-b19b6425ada6
description: "Recreate Illustrated face eye darts and gaze from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Illustrated face eye darts and gaze

Use the [implementation guide](../../documentation/fx-b19b6425ada6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/AnimatedFace.tsx) around lines 72–177; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Eyes randomly dart ±2.2x/±1y after2.6–6.8s, hold.7–1.9s, return; pointer gaze is smoothed.075 and capped2.6px/1.7px with120ms transform interpolation.

Keep the original React / Framer Motion / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-b19b6425ada6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
