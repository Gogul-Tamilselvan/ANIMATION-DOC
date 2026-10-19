---
name: fx-d59df948ee14
description: "Recreate timeline · create Reduced Timeline from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# timeline · create Reduced Timeline

Use the [implementation guide](../../documentation/fx-d59df948ee14.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/cinematic/timeline.js) around lines 133–158; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- export function createReducedTimeline ({ stage, scrubLayer, still }) {
- stage.style.setProperty('--vig', '0.6')
- stage.style.setProperty('--cold', '0.12')
- scrubLayer.appendChild(img)
- defaults: { ease: 'none' },
- scrollTrigger: { trigger: '#prologue', start: 'top top', end: 'bottom bottom', scrub: true },
- tl.fromTo(scrubLayer, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.08)
- .to(scrubLayer, { opacity: 0, duration: 0.2 }, 0.8)
- start: 'top 70%',

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-d59df948ee14/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
