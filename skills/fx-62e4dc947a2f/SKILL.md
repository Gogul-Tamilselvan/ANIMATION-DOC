---
name: fx-62e4dc947a2f
description: "Recreate Cl Pin Breathe keyframe effect from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Cl Pin Breathe keyframe effect

Use the [implementation guide](../../documentation/fx-62e4dc947a2f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/contact.css) around lines 489–492; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes cl-pin-breathe {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
- .cl-pin {
  width: clamp(26px, 4vh, 36px);
  color: #7A1410;
  filter: drop-shadow(0 4px 8px rgba(60, 12, 6, 0.35));
  animation: cl-pin-breathe 3.6s ease-in-out infinite;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-62e4dc947a2f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
