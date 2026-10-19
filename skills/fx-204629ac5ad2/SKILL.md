---
name: fx-204629ac5ad2
description: "Recreate Ai Video Story — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Ai Video Story — original sequence

Use the [implementation guide](../../documentation/fx-204629ac5ad2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/AiVideoStory.tsx) around lines 1–186; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-av=`.

- renditions written by the asset pipeline (a 1440p tier exists where a 4K master was supplied)
- beat(tl, q('[data-av="frame"]'), { at: [0, 350], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-av="copy"]'), { at: [250, 800], dir: 'depth', amount: 0.5, stagger: 0.08, ease: EASE.settle })
- beat(tl, q('[data-av="v1"]'), { at: [350, 1100], dir: 'depth', amount: 1, ease: EASE.settle })
- beat(tl, q('[data-av="v1-copy"]'), { at: [600, 1200], dir: 'depth', amount: 0.4, stagger: 0.06, ease: EASE.settle })
- beat(tl, q('[data-av="v2"]'), { at: [550, 1250], dir: 'bottom', from: { scale: 0.96 }, to: { scale: 1 } })
- beat(tl, q('[data-av="statement"]'), { at: [600, 1300], dir: 'bottom', amount: 0.6, from: { scale: 0.97 }, to: { scale: 1 } })
- beat(tl, q('[data-av="v3"]'), { at: [650, 1350], dir: 'bottom', from: { scale: 0.96 }, to: { scale: 1 } })
- beat(tl, q('[data-av="process-line"]'), { at: [850, 1250], dir: 'fade' })
- beat(tl, q('[data-av="process"]'), { at: [850, 1450], dir: 'left', amount: 0.5, stagger: 0.07 })
- beat(tl, q('[data-av="chapter"]'), { at: [0, 500], dir: 'depth', amount: 0.4, stagger: 0.08, ease: EASE.settle })
- beat(tl, q('[data-av="v4"]'), { at: [150, 750], dir: 'depth', amount: 1, ease: EASE.settle })
- beat(tl, q('[data-av="v4-copy"]'), { at: [500, 1000], dir: 'bottom', amount: 0.3, stagger: 0.08 })

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-204629ac5ad2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
