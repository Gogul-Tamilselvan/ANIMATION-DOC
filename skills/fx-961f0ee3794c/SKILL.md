---
name: fx-961f0ee3794c
description: "Recreate Work — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Work — original sequence

Use the [implementation guide](../../documentation/fx-961f0ee3794c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Work.tsx) around lines 1–452; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-wk=`.

- Case-study panel: opens smoothly, no layout shift, honest about pending production video.
- const N = c.items.length
- const COPIES = 4
- const SECONDS_PER_CARD = 6.5
- beat(tl, q('[data-wk="env"]'), { at: [0, 350], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-wk="frame"]'), { at: [100, 600], dir: 'fade', stagger: 0.05, ease: EASE.soft })
- beat(tl, q('[data-wk="head"]'), { at: [150, 700], dir: 'left', amount: 0.5, stagger: 0.06 })
- tl.fromTo(q('[data-wk="tile"]'), { '--enter': 1, opacity: 0 }, { '--enter': 0, opacity: 1, duration: 0.85, ease: EASE.cine, stagger: inStep(0.09) }, 0.35)
- tl.fromTo(q('[data-wk="media"]'), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: EASE.cine, stagger: inStep(0.09) }, 0.5)
- tl.fromTo(q('[data-wk="tile"] [data-wk-open]'), { x: 44, rotationY: -70, opacity: 0, transformPerspective: 600 }, { x: 0, rotationY: 0, opacity: 1, duration: 0.6, ease: EASE.cine, stagger: inStep(0.09) }, 0.62)
- tl.fromTo(q('[data-wk="tile"] [data-wk-num]'), { x: 22, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: EASE.cine, stagger: inStep(0.09) }, 0.7)
- beat(tl, q('[data-wk="foot"]'), { at: [900, 1400], dir: 'bottom', amount: 0.35, stagger: 0.06 })
- duration: 0.8,
- ease: EASE.cine,

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-961f0ee3794c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
