---
name: fx-c98825e33c87
description: "Recreate Approach — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Approach — original sequence

Use the [implementation guide](../../documentation/fx-c98825e33c87.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Approach.tsx) around lines 1–270; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-ap=`.

- A photograph in the collage: a hairline frame, the pixels revealed inside a mask.
- beat(tl, q('[data-ap="grid"]'), { at: [0, 350], dir: 'fade', to: { opacity: 1 }, ease: EASE.soft })
- beat(tl, q('[data-ap="edge"]'), { at: [200, 650], dir: 'fade', stagger: 0.04, ease: EASE.soft })
- tl.fromTo(q('[data-ap="mask"]'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: EASE.cine, stagger: 0.06 }, 0.35)
- tl.fromTo(q('[data-ap="img"]'), { yPercent: 10, scale: 1.04 }, { yPercent: 0, scale: 1, duration: 0.7, ease: EASE.cine, stagger: 0.06 }, 0.35)
- beat(tl, q('[data-ap="icon"]'), { at: [400, 1050], dir: 'bottom', amount: 0.4, stagger: 0.05 })
- beat(tl, q('[data-ap="label"]'), { at: [500, 1150], dir: 'bottom', amount: 0.45, stagger: 0.05 })
- beat(tl, q('[data-ap="head"]'), { at: [450, 1000], dir: 'bottom', amount: 0.5, stagger: 0.06 })
- tl.fromTo(q('[data-ap="giant"]'), { xPercent: -22, opacity: 0, clipPath: 'inset(0 0 0 100%)' }, { xPercent: 0, opacity: 1, clipPath: 'inset(0 0 0 0%)', duration: 0.5, ease: EASE.cine, stagger: 0.08 }, 0.7)
- beat(tl, q('[data-ap="final"]'), { at: [1050, 1500], dir: 'fade', stagger: 0.06, ease: EASE.soft })

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-c98825e33c87/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
