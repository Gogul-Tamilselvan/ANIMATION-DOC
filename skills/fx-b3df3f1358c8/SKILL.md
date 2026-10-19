---
name: fx-b3df3f1358c8
description: "Recreate Services Intro — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Services Intro — original sequence

Use the [implementation guide](../../documentation/fx-b3df3f1358c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/ServicesIntro.tsx) around lines 1–116; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-si=`.

- ---- cinematic production environment -------------------------
- beat(tl, q('[data-si="env"]'), { at: [0, 300], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-si="image"]'), { at: [250, 800], dir: 'depth', amount: 0.9, from: { scale: 1.08 }, to: { scale: 1 }, ease: EASE.settle })
- beat(tl, q('[data-si="headline"]'), { at: [350, 900], dir: 'depth', amount: 0.6, ease: EASE.settle })
- beat(tl, q('[data-si="labels"]'), { at: [450, 950], dir: 'fade' })
- tl.fromTo(q('[data-si="giant"]'), { yPercent: 100 }, { yPercent: 0, duration: 0.65, ease: EASE.cine }, 0.5)
- beat(tl, q('[data-si="copy"]'), { at: [700, 1300], dir: 'bottom', amount: 0.3, stagger: 0.07 })
- beat(tl, q('[data-si="strip"] > *'), { at: [1000, 1450], dir: 'bottom', amount: 0.25, stagger: 0.05 })
- tl.fromTo(q('[data-si="image"]'), { scale: 1.006 }, { scale: 1, duration: 0.35, ease: EASE.settle }, 1.5)

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b3df3f1358c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
