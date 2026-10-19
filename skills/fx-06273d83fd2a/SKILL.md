---
name: fx-06273d83fd2a
description: "Recreate .sr-canvas interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sr-canvas interaction

Use the [implementation guide](../../documentation/fx-06273d83fd2a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 2831–2844; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.sr-canvas`.

- .sr-canvas { display: block;
                                                            
  width: min(52vw, 640px);
  height: 62svh;
  opacity: 0;
  transition: opacity 1.4s var(--ease-soft);
                                                                                                         
  -webkit-mask-image: radial-gradient(72% 66% at 50% 52%, #000 46%, transparent 88%);
          mask-image: radial-gradient(72% 66% at 50% 52%, #000 46%, transparent 88%); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-06273d83fd2a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
