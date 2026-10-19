---
name: fx-e044b1fdc5be
description: "Recreate Phone and hand rise with projected live UI from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Phone and hand rise with projected live UI

Use the [implementation guide](../../documentation/fx-e044b1fdc5be.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Products.tsx) around lines 14–67; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#products`.

- Phone rises yPercent16 over .7s, hand yPercent12 over .6s; projected live HTML screen draws its SVG data line, callout connector draws, right screenshots/table rows stagger into place.
- beat(tl, q('[data-pr="canvas"]'), { at: [0, 350], dir: 'fade', ease: EASE.soft })
- beat(tl, q('[data-pr="head"]'), { at: [150, 750], dir: 'left', amount: 0.5, stagger: 0.07 })
- tl.fromTo(q('[data-ph="phone"]'), { yPercent: 16, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: EASE.cine }, 0.35)
- tl.fromTo(q('[data-ph="hand"]'), { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: EASE.cine }, 0.55)
- tl.fromTo(q('[data-zy-line]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: EASE.inOut }, 0.9)
- beat(tl, q('[data-pr="callout"]'), { at: [650, 1100], dir: 'top', amount: 0.8 })
- tl.fromTo(q('[data-pr="connector"]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: EASE.inOut }, 0.7)
- beat(tl, q('[data-pr="shot-1"]'), { at: [850, 1300], dir: 'right', amount: 1.1 })
- beat(tl, q('[data-pr="shot-2"]'), { at: [1000, 1450], dir: 'right', amount: 1.1 })
- beat(tl, q('[data-pr="shot-meta"]'), { at: [1050, 1450], dir: 'right', amount: 0.4, stagger: 0.05 })
- beat(tl, q('[data-pr="row"]'), { at: [1150, 1550], dir: 'right', amount: 0.6, stagger: 0.09 })
- tl.fromTo(q('[data-pr="hand"]'), { scale: 1.012 }, { scale: 1, duration: 0.4, ease: EASE.settle }, 1.5)
- beat(tl, q('[data-pr="foot"]'), { at: [1500, 1900], dir: 'fade', stagger: 0.08, ease: EASE.soft })
- tl.to(el, { y: -4, rotation: -0.25, duration: 4.2, ease: 'sine.inOut' })
- tl.to(el, { y: 3, rotation: 0.2, duration: 4.2, ease: 'sine.inOut' })

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e044b1fdc5be/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
