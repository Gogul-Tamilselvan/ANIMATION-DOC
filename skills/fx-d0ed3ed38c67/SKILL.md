---
name: fx-d0ed3ed38c67
description: "Recreate Studio Section · Studio Section from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Studio Section · Studio Section

Use the [implementation guide](../../documentation/fx-d0ed3ed38c67.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/studio/StudioSection.tsx) around lines 32–99; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- show: { transition: { delayChildren: reduced ? 0 : 0.05 } },
- hidden: { opacity: 0, y: 18 },
- opacity: 1,
- transition: reduced ? { duration: 0 } : { duration: 0.9, ease: ease.paper },
- * Placed, not flown in: opacity and a few pixels of lift, one after another.
- * No spring, no rotation on entry — the resting angle is where each card
- hidden: { opacity: 0, y: 26 },
- opacity: 1,
- transition: reduced
- ? { duration: 0 }
- : { duration: 1.05, delay: 0.28 + i * 0.16, ease: ease.paper },

Keep the original Framer Motion / WebGL / Three.js / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-d0ed3ed38c67/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
