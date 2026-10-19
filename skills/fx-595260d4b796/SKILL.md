---
name: fx-595260d4b796
description: "Recreate jon · the storm from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# jon · the storm

Use the [implementation guide](../../documentation/fx-595260d4b796.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/jon/jon.js) around lines 151–187; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- { trigger: section, start: 'top 130%', end: 'bottom -30%' },
- if (shakeSeed !== 0) { shakeWrap.style.transform = ''; shakeSeed = 0 }
- const x = (Math.sin(shakeSeed * 31.7) + Math.sin(shakeSeed * 19.3 + 2)) * 1.6 * s
- const y = (Math.sin(shakeSeed * 27.1 + 1) + Math.sin(shakeSeed * 41.9)) * 1.2 * s
- const r = Math.sin(shakeSeed * 13.7 + 3) * 0.12 * s
- shakeWrap.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(3)}deg)`
- viewport.style.setProperty(`--jon-${key}`, lightState[key].toFixed(3))

Keep the original GSAP / ScrollTrigger / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-595260d4b796/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
