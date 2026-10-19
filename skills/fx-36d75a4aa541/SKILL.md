---
name: fx-36d75a4aa541
description: "Recreate timeline · create Master Timeline from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# timeline · create Master Timeline

Use the [implementation guide](../../documentation/fx-36d75a4aa541.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/cinematic/timeline.js) around lines 16–37; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- export function createMasterTimeline ({ stage, scrubLayer, scrubber, dragon, captions }) {
- defaults: { ease: 'none' },
- start: 'top top',
- end: 'bottom bottom',
- scrub: true,
- scrubber?.setActive(p > 0.34 && p < 0.96)
- const at = (obj, vars, start, end, ease = 'sine.inOut') =>
- tl.to(obj, { ...vars, duration: Math.max(end - start, 0.001), ease }, start)

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-36d75a4aa541/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
