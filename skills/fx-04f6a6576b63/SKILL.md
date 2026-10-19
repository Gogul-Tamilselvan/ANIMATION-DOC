---
name: fx-04f6a6576b63
description: "Recreate Riseup keyframe effect from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Riseup keyframe effect

Use the [implementation guide](../../documentation/fx-04f6a6576b63.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 59–66; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes riseUp {
  from {
    transform: translateY(115%);
  }
  to {
    transform: translateY(0);
  }
}
- .intro-curtain .rise {
  animation: riseUp 1.5s var(--d, 0s) cubic-bezier(0.19, 1, 0.22, 1) both;
}
- .is-ready .hero .rise {
  animation: riseUp 1.7s calc(var(--d, 0s) + 0.55s) cubic-bezier(0.19, 1, 0.22, 1) both;
}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-04f6a6576b63/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
