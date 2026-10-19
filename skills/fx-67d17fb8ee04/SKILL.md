---
name: fx-67d17fb8ee04
description: "Recreate Contact — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Contact — original sequence

Use the [implementation guide](../../documentation/fx-67d17fb8ee04.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Contact.tsx) around lines 1–326; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-ct=, [data-depth]`.

- the enquiry goes to the studio's mailbox through api/contact.php (PHP on the host); should the  endpoint be unavailable, the visitor's mail app opens with the message composed instead
- const PERSPECTIVE = 1800
- const SCREEN_REST_Z = -40
- beat(tl, q('[data-ct="grid"]'), { at: [0, 400], dir: 'fade', ease: EASE.soft })
- { z: SCREEN_REST_Z, scale: PERSPECTIVE / (PERSPECTIVE + SCREEN_REST_Z), opacity: 1, filter: 'brightness(1) blur(0px)', duration: 0.6, ease: EASE.settle },
- tl.fromTo(q('[data-ct="screen"]'), { rotationY: 1.2, rotationX: 0.6 }, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'sine.inOut' }, 0.7)
- beat(tl, q('[data-ct="people"]'), { at: [900, 1550], dir: 'depth', amount: 1.1, from: { y: 26 }, to: { y: 0 }, ease: EASE.settle })
- tl.fromTo(r, { opacity: 0, letterSpacing: `${spacing * 1.65}px`, filter: 'blur(6px)' }, { opacity: 1, letterSpacing: `${spacing}px`, filter: 'blur(0px)', duration: 0.6, ease: EASE.settle, clearProps: 'letterSpacing' }, 1.2)
- beat(tl, q('[data-ct="vignette"]'), { at: [1200, 1800], dir: 'fade', from: { opacity: 1 }, to: { opacity: 0.35 }, ease: EASE.soft })
- beat(tl, q('[data-ct="mark"]'), { at: [1300, 1800], dir: 'fade', stagger: 0.02, ease: EASE.soft })
- beat(tl, q('[data-ct="copy"]'), { at: [1500, 2050], dir: 'fade', stagger: 0.04, ease: EASE.soft })
- tl.to(sc, { rotationY: 0.6, rotationX: -0.35, y: -3, duration: 6, ease: 'sine.inOut' })
- tl.to(sc, { rotationY: -0.5, rotationX: 0.3, y: 3, duration: 6, ease: 'sine.inOut' })
- x: gsap.quickTo(l, 'x', { duration: 1.2, ease: 'power3.out' }),
- y: gsap.quickTo(l, 'y', { duration: 1.2, ease: 'power3.out' }),

Keep the original React / GSAP / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-67d17fb8ee04/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
