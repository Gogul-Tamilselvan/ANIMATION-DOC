---
name: fx-600a56a33520
description: "Recreate Services Grid — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Services Grid — original sequence

Use the [implementation guide](../../documentation/fx-600a56a33520.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/ServicesGrid.tsx) around lines 1–124; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-sg=`.

- One dimensional service card: media plane + floating caption + control.
- beat(tl, q('[data-sg="frame"]'), { at: [0, 350], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-sg="top"]'), { at: [100, 600], dir: 'bottom', amount: 0.3, stagger: 0.08 })
- beat(tl, card, { at: w, dir: 'bottom', amount: 0.9, ease: EASE.cine })
- if (media) beat(tl, media, { at: [w[0] + 90, w[1] + 260], dir: 'depth', amount: 0.5, ease: EASE.settle })
- beat(tl, q('[data-sg="outro"]'), { at: [1500, 1900], dir: 'bottom', amount: 0.35, stagger: 0.07 })

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-600a56a33520/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
