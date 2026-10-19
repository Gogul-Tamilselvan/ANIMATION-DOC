---
name: fx-984619ef8b73
description: "Recreate Seed aperture prologue from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Seed aperture prologue

Use the [implementation guide](../../documentation/fx-984619ef8b73.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 1390–1442; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#s0`.

- Seed scales from zero over .9s, pulses to 1.6, then a circle clip opens to 75% over 1.9s; growing field intro follows. Bloom shifts/zooms the photograph into view.
- .fromTo('#seed', { scale: 0 }, { scale: 1, duration: D(0.9), ease: 'expo.out' }, 5.8 * k)
- .to('#seed', { scale: 1.6, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 6.7 * k)
- .to(s0, { clipPath: 'circle(75% at 50% 50%)', duration: D(1.9), ease: 'expo.inOut' }, 7.6 * k)
- .to(field, { intro: 1, duration: D(2.4), ease: 'expo.out' }, 8.4 * k)
- gsap.to(holdEl, { autoAlpha: 0, duration: 0.8, delay: 0.3 });
- .to(field, { g: 1.12, duration: 0.6, ease: 'power2.out' }, 0)
- .to(win0, { yPercent: 0, duration: D(2.4), ease: 'expo.out' }, 0.25)
- .fromTo(P0.s, { sy: -0.14, zoom: 1.14 }, { sy: 0, zoom: 1, duration: D(2.8), ease: 'expo.out' }, 0.25)
- .to(field, { alpha: LAND ? 0.5 : 0, duration: 1.8 }, 0.5)
- .to('#shade0', { autoAlpha: 1, duration: 1.6 }, 1.2)
- .to(chromeEl, { autoAlpha: 1, duration: D(1.2) }, 1.6)
- gsap.to(cueEl, { autoAlpha: 1, duration: 1 });

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-984619ef8b73/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
