---
name: fx-cde05cc0ee83
description: "Recreate Editorial hover zoom, gradient and glass caption from R-VERIE-A-Waking-Dream-main using the preserved source implementation. Use when this exact effect is requested."
---

# Editorial hover zoom, gradient and glass caption

Use the [implementation guide](../../documentation/fx-cde05cc0ee83.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/R-VERIE-A-Waking-Dream-main/src/components/sections/Editorial.tsx) around lines 1–135; the excerpt alone may depend on its surrounding state.

Trigger: Source state, hover/focus, or original component lifecycle. Target: `#reverie`.

- Artwork scales1→1.06 over1200ms luxury ease. Gradient opacity.7→.9 over500ms, glass caption rises translateY3→0 and opacity0→1 over500ms. Original independent Framer curtain scaleY1→0 at40% visible1.1s remains intact.

Keep the original React / Tailwind CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/interface-utility-motion/fx-cde05cc0ee83/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
