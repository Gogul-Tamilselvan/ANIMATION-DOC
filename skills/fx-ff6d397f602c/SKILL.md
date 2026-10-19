---
name: fx-ff6d397f602c
description: "Recreate jon · reduced motion: stills, simple fades, full story preserved from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# jon · reduced motion: stills, simple fades, full story preserved

Use the [implementation guide](../../documentation/fx-ff6d397f602c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/jon/jon.js) around lines 117–150; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- defaults: { ease: 'none' },
- scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
- tl.to(veil, { opacity: 0.25, duration: 0.1 }, 0)
- .fromTo(kicker, { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.02)
- .to(kicker, { opacity: 0, duration: 0.05 }, 0.12)
- tl.fromTo(m.el, { opacity: 0 }, { opacity: 1, duration: 0.05 }, at)
- .to(m.el, { opacity: 0, duration: 0.04 }, at + 0.075)
- tl.to(veil, { opacity: 1, duration: 0.06 }, 0.78)
- tl.fromTo(finale.name, { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.85)
- tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.02 }, at)
- if (i < subtitleEls.length - 1) tl.to(el, { opacity: 0, duration: 0.015 }, at + 0.025)
- tl.fromTo(finale.rule, { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.965)
- tl.fromTo(finale.quote, { opacity: 0 }, { opacity: 1, duration: 0.03 }, 0.975)
- return { scrubber }

Keep the original GSAP / ScrollTrigger / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ff6d397f602c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
