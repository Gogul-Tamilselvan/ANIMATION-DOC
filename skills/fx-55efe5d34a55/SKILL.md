---
name: fx-55efe5d34a55
description: "Recreate Masked word rise and blurred copy from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Masked word rise and blurred copy

Use the [implementation guide](../../documentation/fx-55efe5d34a55.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 597–648; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.wi`.

- Words emerge from yPercent 118 with 2.5-degree rotation, 1.5s expo.out and .06 stagger; exit -118/.7s power3.in. Copy fades through 6px blur.
- const D = (d) => (RM ? 0.01 : d);
- if (RM) { gsap.set(ws, { yPercent: 0, rotate: 0 }); gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }); return; }
- gsap.fromTo(ws, { yPercent: 118, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: o.d || 1.5, ease: 'expo.out', stagger: o.st ?? 0.06, delay: o.delay || 0, overwrite: true });
- if (RM) { gsap.to(el, { autoAlpha: 0, duration: 0.3 }); return; }
- gsap.to(ws, { yPercent: -118, duration: 0.7, ease: 'power3.in', stagger: 0.02, overwrite: true });
- show: () => gsap.fromTo(el, { autoAlpha: 0, y, filter: 'blur(6px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: D(o.d || 1.3), delay: o.delay || 0, ease: 'expo.out', overwrite: true, clearProps: 'filter' }),
- hide: () => gsap.to(el, { autoAlpha: 0, y: -y * 0.5, filter: 'blur(6px)', duration: D(0.55), ease: 'power2.in', overwrite: true }),

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-55efe5d34a55/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
