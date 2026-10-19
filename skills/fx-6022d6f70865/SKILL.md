---
name: fx-6022d6f70865
description: "Recreate Bloomdrift keyframe effect from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Bloomdrift keyframe effect

Use the [implementation guide](../../documentation/fx-6022d6f70865.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/memory.css) around lines 292–295; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes bloomDrift {
  from { transform: translate3d(-.7vw, .5vh, 0) rotate(-7deg)  scale(.95); }
  to   { transform: translate3d( .7vw, -.9vh, 0) rotate(  9deg) scale(1.04); }
}
- /* ---------- jasmine ----------
   She is wearing one. These are the same flower, drifting loose in
   the room — three of them, and never in the middle of the frame. */

.bloom {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--w);
  height: var(--w);
  opacity: var(--op);
  filter: blur(var(--soft)) drop-shadow(0 0 10px rgba(255, 226, 170, .35));
  will-change: transform;
  animation: bloomDrift var(--dur) ease-in-out var(--delay) infinite alternate;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6022d6f70865/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
