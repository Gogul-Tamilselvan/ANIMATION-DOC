---
name: fx-858857b64037
description: "Recreate Polaroid Card · Polaroid Card from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Polaroid Card · Polaroid Card

Use the [implementation guide](../../documentation/fx-858857b64037.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/studio/PolaroidCard.tsx) around lines 47–96; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- /* The stagger sits on its own wrapper. Framer drives a transform on the
- element it animates, so a static transform on the same node would be
- <div className="polaroid-slot" style={{ transform: `translateY(${item.drop}%)` }}>

Keep the original Framer Motion / WebGL / Three.js / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-858857b64037/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
