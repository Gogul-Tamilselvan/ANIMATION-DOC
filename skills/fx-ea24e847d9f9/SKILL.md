---
name: fx-ea24e847d9f9
description: "Recreate Hero — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero — original sequence

Use the [implementation guide](../../documentation/fx-ea24e847d9f9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Hero.tsx) around lines 1–234; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-hero], [data-hero=`.

- the photograph's own box (contain-fitted), so the lens light sits exactly on the glass
- const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
- beat(tl, q('[data-hero="canvas"]'), { at: [0, 500], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-hero="character"]'), { at: [650, 1600], dir: 'depth', amount: 1.4, from: { y: 36 }, to: { y: 0 }, ease: EASE.settle })
- beat(tl, q('[data-hero="rim"]'), { at: [850, 1750], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-hero="left"]'), { at: [850, 1500], dir: 'left' })
- beat(tl, q('[data-hero="left"] > *'), { at: [850, 1500], dir: 'left', amount: 0.35, stagger: 0.045 })
- beat(tl, q('[data-hero="stats"]'), { at: [950, 1550], dir: 'left' })
- beat(tl, q('[data-hero="ctas"]'), { at: [1050, 1600], dir: 'left' })
- beat(tl, q('[data-hero="right"]'), { at: [900, 1550], dir: 'right', stagger: 0.09 })
- tl.fromTo(q('[data-hero="character"]'), { y: 3 }, { y: 0, duration: 0.4, ease: EASE.settle }, 2.0)
- beat(tl, q('[data-hero="vignette"]'), { at: [2000, 2400], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-hero="glint"]'), { at: [1900, 2300], dir: 'fade', ease: EASE.soft })
- tl.fromTo(streaks, { xPercent: -130, opacity: 0 }, { xPercent: 130, opacity: 1, duration: 0.9, ease: 'power3.inOut' })
- tl.to(streaks, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0.72)

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-ea24e847d9f9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
