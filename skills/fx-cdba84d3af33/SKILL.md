---
name: fx-cdba84d3af33
description: "Recreate hero · mouse responsive environment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero · mouse responsive environment

Use the [implementation guide](../../documentation/fx-cdba84d3af33.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/hero/hero.js) around lines 112–166; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.hero-cursor-glow`.

- const eased = { x: 0, y: 0 }
- { trigger: hero, start: 'top 130%', end: 'bottom -30%' },
- eased.x += (pointer.x - eased.x) * k
- eased.y += (pointer.y - eased.y) * k
- setContent({ x: eased.x * -18, y: eased.y * -10 })
- layerSetters[i]({ x: eased.x * -34 * (1 - l.depth * 0.7), y: eased.y * -18 * (1 - l.depth * 0.7) })
- gsap.to(cta, {
- duration: 0.5,
- ease: 'power2.out',
- gsap.to(cta, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' })

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-cdba84d3af33/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
