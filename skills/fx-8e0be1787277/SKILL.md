---
name: fx-8e0be1787277
description: "Recreate Velocity-reactive mandalas and bidirectional ribbon rows from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Velocity-reactive mandalas and bidirectional ribbon rows

Use the [implementation guide](../../documentation/fx-8e0be1787277.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 20–36; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `[data-spin], [data-marquee]`.

- data-spin mandalas rotate one turn over signed seconds; scroll velocity/260 capped7 boosts spin and marquee; .93 frame-scaled decay, .92 flow smoothing, opposite rows reverse on upward scroll.
- const spins=gsap.utils.toArray<HTMLElement>('[data-spin]').map(el=>{const s=parseFloat(el.dataset.spin||'60');return gsap.to(el,{rotation:s>0?360:-360,duration:Math.abs(s),repeat:-1,ease:'none'});});

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-8e0be1787277/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
