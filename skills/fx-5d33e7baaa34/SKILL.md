---
name: fx-5d33e7baaa34
description: "Recreate hero · reveal choreography from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero · reveal choreography

Use the [implementation guide](../../documentation/fx-5d33e7baaa34.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/hero/hero.js) around lines 75–111; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.hero-rule`.

- gsap.set(lines, { opacity: 1 })
- gsap.set(nav, { opacity: 1 })
- gsap.set(nav, { yPercent: -110, opacity: 0 })
- defaults: { ease: 'power3.out' },
- .to(nav, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power2.out' }, 0.15)
- .fromTo(kicker, { opacity: 0, y: 26, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0 }, 0.1)
- .fromTo(heading, { opacity: 0, y: 42, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.35 }, 0.28)
- .fromTo(subtitle, { opacity: 0, y: 30, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1 }, 0.52)
- .fromTo(cta, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9 }, 0.74)
- .fromTo(hero.querySelector('.hero-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.5)
- start: 'top 62%',
- gsap.fromTo(hero.querySelector('.hero-content'),
- ease: 'none',
- scrollTrigger: { trigger: hero, start: 'top bottom', end: 'top top', scrub: true },

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-5d33e7baaa34/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
