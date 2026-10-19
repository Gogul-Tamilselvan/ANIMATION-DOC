---
name: fx-bb3748869464
description: "Recreate dany · choreography from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# dany · choreography

Use the [implementation guide](../../documentation/fx-bb3748869464.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/dany/dany.js) around lines 167–270; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- defaults: { ease: 'none' },
- start: 'top top',
- end: 'bottom bottom',
- scrub: true,
- scrubber?.setActive(self.progress > 0.04 && self.progress < 0.92)
- const at = (obj, varsIn, start, end, ease = 'sine.inOut') =>
- tl.to(obj, { ...varsIn, duration: Math.max(end - start, 0.001), ease }, start)
- tl.fromTo(kicker,
- { opacity: 0, letterSpacing: '0.6em', filter: 'blur(9px)' },
- { opacity: 1, letterSpacing: '0.42em', filter: 'blur(0px)', duration: 0.045, ease: 'sine.out' }, 0.03)
- at(kicker, { opacity: 0, filter: 'blur(7px)' }, 0.09, 0.12, 'sine.in')
- at(veil, { opacity: 0 }, 0.055, 0.125, 'sine.out')
- tl.fromTo(canvas, { scale: 1.07 }, { scale: 1, duration: 0.22, ease: 'sine.out' }, 0.06)
- if (scrubber) at(scrubber.state, { target: 1 }, 0.1, 0.76, 'none')
- tl.fromTo(m.rule, { scaleX: 0 }, { scaleX: 1, duration: 0.02, ease: 'power2.out' }, start)
- tl.fromTo(m.title,
- { opacity: 0, y: 26, filter: 'blur(8px)' },
- { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.028, ease: 'sine.out' }, start + 0.004)
- tl.fromTo(m.text,
- { opacity: 0, y: 18 },
- { opacity: 0.92, y: 0, duration: 0.026, ease: 'sine.out' }, start + 0.016)
- tl.fromTo(m.el, { y: 8 }, { y: -8, duration: end - start, ease: 'none' }, start)
- at(m.el, { opacity: 0, filter: 'blur(5px)' }, end - 0.018, end, 'sine.in')
- tl.set(m.el, { opacity: 0 }, end + 0.001)
- tl.fromTo(dragon,
- { xPercent: -160, x: 0, y: '14vh', rotation: 5, opacity: 0 },
- { xPercent: 40, x: '100vw', y: '30vh', rotation: -4, duration: 0.1, ease: 'none' }, 0.585)
- at(dragon, { opacity: 0.55 }, 0.585, 0.605, 'sine.out')
- at(dragon, { opacity: 0 }, 0.655, 0.685, 'sine.in')
- at(veil, { opacity: 1 }, 0.75, 0.81, 'sine.inOut')
- tl.fromTo(finale.nameWrap,
- { opacity: 0, scale: 0.95, filter: 'blur(12px)' },
- { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.028, ease: 'sine.out' }, 0.9)
- tl.fromTo(finale.forge, { opacity: 1 }, { opacity: 0, duration: 0.045, ease: 'sine.inOut' }, 0.915)
- tl.fromTo(finale.subtitle,

Keep the original GSAP / ScrollTrigger / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-bb3748869464/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
