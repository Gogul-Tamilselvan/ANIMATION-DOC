---
name: fx-217af20f2d7a
description: "Recreate Msgin keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Msgin keyframe effect

Use the [implementation guide](../../documentation/fx-217af20f2d7a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 10–10; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes msgIn { from { opacity: 0; transform: translateY(12px) scale(.96) } to { opacity: 1; transform: none } }
- .dp-msg { max-width: 84%; padding: 9px 12px; border-radius: 15px; font-size: 12px; line-height: 1.5; animation: msgIn .5s var(--ease) both }
- .dp-event { align-self: center; display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 20px; background: #fdeeea; color: #b4442f; font-size: 11px; animation: msgIn .5s var(--ease) both }
- .dp-try.show .dp-chip { animation: msgIn .45s var(--ease) both }
- .li-msg.enter { animation: msgIn .55s var(--ease) both }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-217af20f2d7a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
