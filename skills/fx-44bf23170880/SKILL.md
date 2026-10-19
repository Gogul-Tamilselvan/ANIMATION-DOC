---
name: fx-44bf23170880
description: "Recreate index · setup from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · setup

Use the [implementation guide](../../documentation/fx-44bf23170880.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 447–534; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.marquee__inner`.

- gsap.set(inner, { clearProps: 'transform' })
- const originals = Array.from(inner.children)
- inner.style.transform = 'translate3d(0px,0,0)'
- const arrows = Array.from(marquee.querySelectorAll('.arrow'))

Keep the original GSAP / ScrollTrigger / WebGL / Three.js / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-44bf23170880/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
