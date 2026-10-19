---
name: fx-b440dbf91b6a
description: "Recreate Intro — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Intro — original sequence

Use the [implementation guide](../../documentation/fx-b440dbf91b6a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Intro.tsx) around lines 1–206; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-header-brand] [data-lockup], [data-scene], [data-core], [data-orbit], [data-ring], [data-sat], [data-axis], [data-element], [data-ball], [data-line], [data-ball-shadow]`.

- 00 / OPENING LOGO ANIMATION — 5-second brand reveal. White canvas → elements awaken → they connect into an orbital system → the logo resolves out of that light → the lockup travels CENTRE → UPPER-LEFT and locks into the header. The logo is the studio's artwork, whole: nothing is assembled from pieces.
- const S = Math.min(isMobile ? 3.2 : 4.6, (vw * (isMobile ? 0.88 : 0.66)) / hr.width)
- const tl = gsap.timeline({ defaults: { ease: EASE.cine } })
- tl.fromTo(ball, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: EASE.settle }, t0)
- tl.fromTo(sh, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.6, ease: EASE.soft }, t0 + 0.05)
- tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: EASE.cine }, t0 + 0.18)
- tl.to(elements, { x: (i) => [-22, 18, -14, 20][i % 4], y: (i) => [10, 14, -12, -8][i % 4], duration: 0.7, ease: EASE.inOut, stagger: 0.04 }, 0.8)
- tl.to(core, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.9, ease: EASE.settle }, 0.7)
- tl.to(orbit, { opacity: 1, duration: 0.4 }, 0.9)
- tl.to(rings, { strokeDashoffset: 0, duration: 0.8, ease: EASE.inOut, stagger: 0.12 }, 0.95)
- tl.to(axis, { scaleY: 1, opacity: 1, duration: 0.5 }, 1.2)
- tl.to(sats, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: EASE.settle }, 1.15)
- tl.to(orbit, { rotation: 38, duration: 1.7, ease: EASE.inOut }, 0.9)
- tl.to(elements, { opacity: 0, scale: 0.6, duration: 0.45, ease: EASE.soft, stagger: 0.04 }, 1.5)
- tl.to(core, { scale: 2.6, opacity: 0, filter: 'blur(26px)', duration: 0.8, ease: EASE.settle }, 1.6)
- { opacity: 1, scale: S, filter: 'blur(0px) brightness(1)', duration: 0.8, ease: EASE.settle },
- tl.fromTo(art, { y: 18 }, { y: 0, duration: 0.8, ease: EASE.settle }, 1.6)
- tl.to(rings, { strokeDashoffset: 1, duration: 0.5, ease: EASE.inOut, stagger: 0.06 }, 2.05)
- tl.to(sats, { opacity: 0, scale: 0, duration: 0.35, stagger: 0.04 }, 2.05)
- tl.to(axis, { opacity: 0, scaleY: 0, duration: 0.3 }, 2.1)
- tl.to(orbit, { opacity: 0, duration: 0.3 }, 2.25)
- tl.to(lk, { x: 0, y: 0, scale: 1, duration: 0.75, ease: EASE.cine }, 2.75)
- tl.to(el, { opacity: 0, duration: 0.8, ease: EASE.soft }, 4.0)

Keep the original React / GSAP / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-b440dbf91b6a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
