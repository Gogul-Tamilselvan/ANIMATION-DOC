---
name: fx-fc3a5c72c803
description: "Recreate Sheet · Sheet from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Sheet · Sheet

Use the [implementation guide](../../documentation/fx-fc3a5c72c803.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/paper/Sheet.tsx) around lines 28–66; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- crease = 0.5,
- style={reveal ? { animationDelay: `${revealDelay}s` } : undefined}
- maskImage: inkMask(seed + 91),
- style={{ backgroundImage: crumple(seed), opacity: crease }}
- style={{ backgroundImage: fibre(seed + 13), opacity: grain }}

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-fc3a5c72c803/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
