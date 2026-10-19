---
name: fx-a9926137d3c4
description: "Recreate .motion-ready:not(.reduce-motion) .inbox-shell,.motion-ready:not(.reduce-motion) .workflow-card,.motion-ready:not(.reduce-motion) .closing-card interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .motion-ready:not(.reduce-motion) .inbox-shell,.motion-ready:not(.reduce-motion) .workflow-card,.motion-ready:not(.reduce-motion) .closing-card interaction

Use the [implementation guide](../../documentation/fx-a9926137d3c4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.css) around lines 5–5; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.motion-ready:not(.reduce-motion) .inbox-shell,.motion-ready:not(.reduce-motion) .workflow-card,.motion-ready:not(.reduce-motion) .closing-card`.

- .motion-ready:not(.reduce-motion) .inbox-shell,.motion-ready:not(.reduce-motion) .workflow-card,.motion-ready:not(.reduce-motion) .closing-card { transform:translate3d(0,var(--panel-y,0px),0) scale(var(--panel-scale,1));transition-property:opacity;will-change:transform }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-a9926137d3c4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
