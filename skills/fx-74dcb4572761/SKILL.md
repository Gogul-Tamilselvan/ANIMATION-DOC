---
name: fx-74dcb4572761
description: "Recreate jon · choreography from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# jon · choreography

Use the [implementation guide](../../documentation/fx-74dcb4572761.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/jon/jon.js) around lines 188–291; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- defaults: { ease: 'none' },
- start: 'top top',
- end: 'bottom bottom',
- scrub: true,
- scrubber?.setActive(self.progress > 0.04 && self.progress < 0.92)
- const at = (obj, varsIn, start, end, ease = 'sine.inOut') =>
- tl.to(obj, { ...varsIn, duration: Math.max(end - start, 0.001), ease }, start)
- at(veil, { opacity: 0 }, 0.03, 0.11, 'sine.out')
- tl.fromTo(kicker,
- { opacity: 0, letterSpacing: '0.6em', filter: 'blur(9px)' },
- { opacity: 1, letterSpacing: '0.42em', filter: 'blur(0px)', duration: 0.045, ease: 'sine.out' }, 0.025)
- at(kicker, { opacity: 0, filter: 'blur(7px)' }, 0.085, 0.115, 'sine.in')
- tl.fromTo(canvas, { scale: 1.07 }, { scale: 1, duration: 0.22, ease: 'sine.out' }, 0.06)
- if (scrubber) at(scrubber.state, { target: 1 }, 0.1, 0.78, 'none')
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
- at(veil, { opacity: 1 }, 0.78, 0.845, 'sine.inOut')
- tl.fromTo(finale.name,
- { opacity: 0, scale: 0.94, letterSpacing: '0.34em', filter: 'blur(14px)' },
- { opacity: 1, scale: 1, letterSpacing: '0.12em', filter: 'blur(0px)', duration: 0.03, ease: 'sine.out' }, 0.87)
- tl.fromTo(el, { opacity: 0, y: 14, filter: 'blur(6px)' },
- { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.018, ease: 'sine.out' }, inStart)
- if (outStart) at(el, { opacity: 0, filter: 'blur(5px)' }, outStart, outStart + 0.014, 'sine.in')
- tl.fromTo(finale.rule, { scaleX: 0 }, { scaleX: 1, duration: 0.02, ease: 'power2.inOut' }, 0.978)
- tl.fromTo(finale.quote, { opacity: 0, y: 12 },
- { opacity: 1, y: 0, duration: 0.02, ease: 'sine.out' }, 0.984)
- return { scrubber }

Keep the original GSAP / ScrollTrigger / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-74dcb4572761/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
