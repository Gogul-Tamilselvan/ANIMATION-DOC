---
name: fx-1cc76521cc82
description: "Recreate Magnet · Magnet from Portfolio2-main using the preserved source implementation. Use when this exact effect is requested."
---

# Magnet · Magnet

Use the [implementation guide](../../documentation/fx-1cc76521cc82.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Portfolio2-main/src/components/Magnet.tsx) around lines 18–70; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. 

- activeTransition = 'transform 0.3s ease-out',
- inactiveTransition = 'transform 0.6s ease-in-out',
- transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
- transition: isActive ? activeTransition : inactiveTransition,
- willChange: 'transform',

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-1cc76521cc82/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is isolated component verified (demo props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
