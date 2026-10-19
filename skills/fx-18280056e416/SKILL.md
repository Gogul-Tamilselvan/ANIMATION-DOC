---
name: fx-18280056e416
description: "Recreate Paper Run · Paper Run from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Paper Run · Paper Run

Use the [implementation guide](../../documentation/fx-18280056e416.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/paper/PaperRun.tsx) around lines 28–55; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- <div className="relative overflow-x-clip">
- transform: 'translate3d(calc(var(--px, 0) * 7px), calc(var(--py, 0) * 5px), 0)',
- willChange: 'transform',
- crease={0.5}

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-18280056e416/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
