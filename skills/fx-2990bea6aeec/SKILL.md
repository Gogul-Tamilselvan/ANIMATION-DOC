---
name: fx-2990bea6aeec
description: "Recreate Typingdot keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Typingdot keyframe effect

Use the [implementation guide](../../documentation/fx-2990bea6aeec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 9–9; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes typingDot { 0%, 60%, 100% { transform: translateY(0); opacity: .45 } 30% { transform: translateY(-4px); opacity: 1 } }
- .dp-typing i, .li-typing i, .li-typing-mini i { width: 6px; height: 6px; border-radius: 50%; background: #8696ad; animation: typingDot 1s infinite }
- .vtyping i { width: .7em; height: .7em; border-radius: 50%; background: #3d7fe6; animation: typingDot 1s infinite }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-2990bea6aeec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
