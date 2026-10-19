---
name: fx-a0b9ce3e438a
description: "Recreate paper · crumple from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# paper · crumple

Use the [implementation guide](../../documentation/fx-a0b9ce3e438a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/lib/paper.ts) around lines 30–43; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- <filter id='c' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>
- </filter>
- <rect width='1200' height='1200' filter='url(#c)'/>
- /** Fine paper fibre. Small tile, cheap, sits at very low opacity. */

Keep the original SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-a0b9ce3e438a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
