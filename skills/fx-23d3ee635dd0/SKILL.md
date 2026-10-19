---
name: fx-23d3ee635dd0
description: "Recreate motion — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# motion — original sequence

Use the [implementation guide](../../documentation/fx-23d3ee635dd0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/lib/motion.ts) around lines 1–269; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Motion system — every section timeline is authored from the document's millisecond tables. Helpers here turn "350–1050 ms, BOTTOM → TOP" into a GSAP tween positioned on an absolute timeline.
- export const EASE = {
- at: [number, number]
- const to = { ...toDir(dir), ...(b.to ?? {}), duration: Math.max(e - s, 16) / 1000, ease: b.ease ?? EASE.cine }
- const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.cine } })
- const rx = gsap.quickTo(el, 'rotationX', { duration: 0.9, ease: 'power3.out' })
- const ry = gsap.quickTo(el, 'rotationY', { duration: 0.9, ease: 'power3.out' })
- x: gsap.quickTo(l, 'x', { duration: 1, ease: 'power3.out' }),
- y: gsap.quickTo(l, 'y', { duration: 1, ease: 'power3.out' }),

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-23d3ee635dd0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
