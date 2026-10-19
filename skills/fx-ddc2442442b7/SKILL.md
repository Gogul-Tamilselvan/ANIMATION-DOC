---
name: fx-ddc2442442b7
description: "Recreate Keyframes: intro ember from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: intro ember

Use the [implementation guide](../../documentation/fx-ddc2442442b7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/intro.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.intro-embers>i`.

- transform:translate3d(0,0,0) scale(.4)
- opacity:0
- opacity:.55
- opacity:.35
- transform:translate3d(var(--drift),-85vh,0) scale(.1)
- opacity:0
- Exact keyframe stops: 0%{transform:translate3d(0,0,0) scale(.4);opacity:0}15%{opacity:.55}80%{opacity:.35}100%{transform:translate3d(var(--drift),-85vh,0) scale(.1);opacity:0}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-ddc2442442b7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
