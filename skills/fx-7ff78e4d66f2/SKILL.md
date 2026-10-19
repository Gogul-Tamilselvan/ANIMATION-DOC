---
name: fx-7ff78e4d66f2
description: "Recreate Work Media — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Work Media — original sequence

Use the [implementation guide](../../documentation/fx-7ff78e4d66f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/WorkMedia.tsx) around lines 1–102; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-wm=`.

- 07 / PRODUCTS / THE FOUNDER — dark → controlled light → the founder frame, one continuous scene.
- tl.fromTo(q('[data-wm="crowd"]'), { opacity: 0, filter: 'brightness(0.2) blur(6px)' }, { opacity: 1, filter: 'brightness(1) blur(0px)', duration: 0.55, ease: 'power2.inOut' }, 0.45)
- tl.fromTo(q('[data-wm="light"]'), { opacity: 0, scaleX: 0.6 }, { opacity: 1, scaleX: 1, duration: 0.55, ease: 'power2.out' }, 0.45)
- beat(tl, q('[data-wm="subject"]'), { at: [700, 1400], dir: 'depth', amount: 1.2, from: { y: 24 }, to: { y: 0 }, ease: EASE.settle })
- beat(tl, q('[data-wm="bracket"]'), { at: [900, 1400], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-wm="copy"]'), { at: [800, 1450], dir: 'depth', amount: 0.4, stagger: 0.07, ease: EASE.settle })
- tl.fromTo(q('[data-wm="founder-img"]'), { opacity: 0, scale: 1.05, filter: 'brightness(0.3) blur(8px)' }, { opacity: 1, scale: 1, filter: 'brightness(1) blur(0px)', duration: 0.7, ease: EASE.settle }, 0.9)
- tl.to(el, { rotationY: 0.7, rotationX: -0.45, y: -4, duration: 5.5, ease: 'sine.inOut' })
- tl.to(el, { rotationY: -0.6, rotationX: 0.4, y: 3, duration: 5.5, ease: 'sine.inOut' })

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-7ff78e4d66f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
