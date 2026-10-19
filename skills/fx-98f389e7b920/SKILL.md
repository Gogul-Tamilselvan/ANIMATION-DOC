---
name: fx-98f389e7b920
description: "Recreate Fadein keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Fadein keyframe effect

Use the [implementation guide](../../documentation/fx-98f389e7b920.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 13–13; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
- html.js body:not(.motion-ready) .hero-deck { opacity: 0; animation: fadeIn .8s ease 3.4s both }
- .hero-intro:not(.reduce-motion) .hero-deck { animation: fadeIn .6s ease both }
- .dp-typing { display: inline-flex; gap: 4px; padding: 11px 13px; border-radius: 15px; background: #eff3f8; align-self: flex-start; animation: fadeIn .3s both }
- .li-sys { align-self: center; display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 20px; background: #fff; border: 1px dashed rgb(12 52 116 / .18); font-size: 10.5px; color: var(--mu); animation: fadeIn .5s both }
- .li-typing { align-self: flex-start; display: inline-flex; align-items: center; gap: 4px; padding: 10px 13px; border-radius: 17px; background: #fff; border: 1px solid var(--bd); font-size: 10.5px; color: var(--mu); animation: fadeIn .3s both }
- .li-convos li.is-new { animation-name: fadeIn }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-98f389e7b920/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
