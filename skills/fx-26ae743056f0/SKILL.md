---
name: fx-26ae743056f0
description: "Recreate Shared idle breathing clock for persistent butterfly swarm from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Shared idle breathing clock for persistent butterfly swarm

Use the [implementation guide](../../documentation/fx-26ae743056f0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ButterflyStream.tsx) around lines 106–138; the excerpt alone may depend on its surrounding state.

Trigger: Idle time plus journey scroll. 

- * scrolls beneath it. ONE animation-frame subscription drives the shared
- * twenty transform updates per frame and nothing else.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-26ae743056f0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
