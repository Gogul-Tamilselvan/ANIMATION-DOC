---
name: fx-97915b398f1a
description: "Recreate HABU button pressure and material variants from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# HABU button pressure and material variants

Use the [implementation guide](../../documentation/fx-97915b398f1a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/ui/button.tsx) around lines 1–66; the excerpt alone may depend on its surrounding state.

Trigger: Source state, hover/focus, or original component lifecycle. Target: `[data-slot="button"]`.

- Base UI button transitions-all and active non-popup translateY1px. Filled hero variant blooms blue glow24→44px over300ms, brighter hover blue, pressed scale.98; heroGhost frosted border charges primary50%, lightens fill and blue glow32px with same300ms and press scale.98. CVA default/outline/secondary/ghost/destructive/link retain distinct material states.

Keep the original React / Tailwind CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/interface-utility-motion/fx-97915b398f1a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
