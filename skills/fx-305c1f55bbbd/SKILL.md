---
name: fx-305c1f55bbbd
description: "Recreate Selectable physical glass material system from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Selectable physical glass material system

Use the [implementation guide](../../documentation/fx-305c1f55bbbd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/ProductSystem.tsx) around lines 60–134; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#product-system`.

- Four thick CSS 3D glass cards rise with stagger, a robot arm resolves from depth; selecting tones changes the material tint. Pointer tilts grid 1.6 degrees and moves its light; object idles -6/4px.
- beat(tl, q('[data-ps="cell"]'), { at: [0, 350], dir: 'fade', stagger: 0.02, ease: EASE.soft })
- beat(tl, q('[data-ps="title"]'), { at: [200, 800], dir: 'depth', amount: 0.4, stagger: 0.07, ease: EASE.settle })
- beat(tl, q('[data-ps="card"]'), { at: [300, 1000], dir: 'bottom', amount: 1.6, stagger: 0.1, ease: EASE.cine })
- beat(tl, q('[data-ps="object"]'), { at: [600, 1250], dir: 'depth', amount: 1.6, from: { y: 30 }, to: { y: 0 }, ease: EASE.settle })
- beat(tl, q('[data-ps="object-shadow"]'), { at: [900, 1350], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-ps="content"]'), { at: [800, 1350], dir: 'depth', amount: 0.5, stagger: 0.06, ease: EASE.settle })
- beat(tl, q('[data-ps="text"]'), { at: [850, 1400], dir: 'fade', stagger: 0.06, ease: EASE.soft })
- beat(tl, q('[data-ps="foot"]'), { at: [1200, 1600], dir: 'fade', stagger: 0.06, ease: EASE.soft })
- tl.to(el, { y: -6, rotation: -0.4, duration: 4.5, ease: 'sine.inOut' })
- tl.to(el, { y: 4, rotation: 0.35, duration: 4.5, ease: 'sine.inOut' })

Keep the original React / GSAP / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-305c1f55bbbd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
