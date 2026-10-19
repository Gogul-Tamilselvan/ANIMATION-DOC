---
name: fx-0021c7f96346
description: "Recreate Petalfall keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Petalfall keyframe effect

Use the [implementation guide](../../documentation/fx-0021c7f96346.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/memory.css) around lines 241–244; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes petalFall {
  from { transform: translate3d(0, -14vh, 0); }
  to   { transform: translate3d(var(--drift), 118vh, 0); }
}
- /* ---------- petals ----------
   The plate already has petals falling through the embrace. These
   extend that fall past the edges of frame; they are terracotta
   and amber because the real ones are (#b47649 / #d3ab7b), not
   pink. Three depths, so the near ones read as defocused bokeh. */

.petal {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--w);
  height: var(--h);
  will-change: transform;
  animation: petalFall var(--dur) linear var(--delay) infinite;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0021c7f96346/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
