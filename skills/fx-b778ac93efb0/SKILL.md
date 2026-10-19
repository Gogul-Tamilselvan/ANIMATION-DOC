---
name: fx-b778ac93efb0
description: "Recreate hero Motion · Pointer Parallax Provider from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero Motion · Pointer Parallax Provider

Use the [implementation guide](../../documentation/fx-b778ac93efb0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/lib/heroMotion.tsx) around lines 23–44; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. 

- const x = useSpring(rawX, { stiffness: 42, damping: 22, mass: 0.7 })
- const y = useSpring(rawY, { stiffness: 42, damping: 22, mass: 0.7 })

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-b778ac93efb0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
