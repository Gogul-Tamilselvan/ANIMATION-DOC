---
name: fx-a9aa6546d8d5
description: "Recreate world · choreography from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# world · choreography

Use the [implementation guide](../../documentation/fx-a9aa6546d8d5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/world/world.js) around lines 83–154; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.world-chill`.

- defaults: { ease: 'none' },
- scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
- tl.set({}, {}, 1) // pin duration to 1 so positions read as scroll fractions
- tl.to(veil, { opacity: 0, duration: 0.18 }, 0)
- .fromTo(kicker, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.05)
- .to(kicker, { opacity: 0, duration: 0.1 }, 0.3)
- tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.07 }, at)
- .to(el, { opacity: 0, duration: 0.06 }, at + 0.11)
- return { wake, scrubber }
- defaults: { ease: 'none' },
- start: 'top top',
- end: 'bottom bottom',
- scrub: true,
- scrubber?.setActive(self.progress > 0.02 && self.progress < 0.98)
- tl.set({}, {}, 1) // pin duration to 1 so positions read as scroll fractions
- tl.to(veil, { opacity: 0, duration: 0.07, ease: 'sine.out' }, 0)
- tl.fromTo(canvas, { scale: 1.07 }, { scale: 1, duration: 0.3, ease: 'sine.out' }, 0)
- tl.fromTo(kicker,
- { opacity: 0, letterSpacing: '0.58em', filter: 'blur(8px)' },
- { opacity: 1, letterSpacing: '0.4em', filter: 'blur(0px)', duration: 0.05, ease: 'sine.out' }, 0.02)
- tl.to(kicker, { opacity: 0, filter: 'blur(6px)', duration: 0.045, ease: 'sine.in' }, 0.1)
- if (scrubber) tl.to(scrubber.state, { target: 1, duration: 0.86 }, 0.08)
- tl.fromTo(el,
- { opacity: 0, letterSpacing: '0.52em', filter: 'blur(7px)' },
- { opacity: 1, letterSpacing: '0.4em', filter: 'blur(0px)', duration: 0.05, ease: 'sine.out' }, at)
- tl.to(el, { opacity: 0, filter: 'blur(6px)', duration: 0.045, ease: 'sine.in' }, at + 0.1)
- if (chill) tl.to(chill, { opacity: 0.92, duration: 0.08, ease: 'sine.in' }, 0.92)
- return { wake, scrubber }

Keep the original GSAP / ScrollTrigger / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-a9aa6546d8d5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
