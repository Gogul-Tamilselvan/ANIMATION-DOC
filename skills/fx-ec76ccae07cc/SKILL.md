---
name: fx-ec76ccae07cc
description: "Recreate epilogue · the reveal from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# epilogue · the reveal

Use the [implementation guide](../../documentation/fx-ec76ccae07cc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/epilogue/epilogue.js) around lines 81–104; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.epilogue-rule`.

- gsap.set([heading, line, bar], { opacity: 1 })
- const reveal = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
- .fromTo(heading, { opacity: 0, y: 30, filter: 'blur(10px)' },
- { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5 }, 0.2)
- .fromTo(line, { opacity: 0, y: 20, filter: 'blur(6px)' },
- { opacity: 0.85, y: 0, filter: 'blur(0px)', duration: 1.2 }, 0.55)
- .fromTo(section.querySelector('.epilogue-rule'), { scaleX: 0 },
- { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0.5)
- .fromTo(bar, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.out' }, 1.0)
- start: 'top 68%',

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ec76ccae07cc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
