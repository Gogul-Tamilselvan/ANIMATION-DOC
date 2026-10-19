---
name: fx-5003d7ed8bb5
description: "Recreate Impact camera recoil, shockwave and light sweep from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Impact camera recoil, shockwave and light sweep

Use the [implementation guide](../../documentation/fx-5003d7ed8bb5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/finale/Finale.tsx) around lines 130–193; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.finale`.

- Impacts make .05s random camera offsets and .32s return, optional scale1.03 recoil, scale .25→2.6 shockwave ring over .75s, and -60→60 xPercent light sweep over .5s.
- tl.to(el, { x: rand(-amp, amp), y: rand(-amp, amp), rotation: rand(-amp, amp) * 0.04, duration: 0.05, ease: "none" });
- tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.32, ease: "power2.out" });
- if (recoil) gsap.fromTo(el, { scale: 1.03 }, { scale: 1, duration: 0.55, ease: "power2.out" });
- gsap.fromTo(el, { opacity: 0.55, scale: 0.25 }, { opacity: 0, scale: 2.6, duration: 0.75, ease: "power2.out" });
- gsap.fromTo(el, { opacity: 0, xPercent: -60 }, { opacity: 0.8, xPercent: 60, duration: 0.5, ease: "sine.inOut", onComplete: () => gsap.to(el, { opacity: 0, duration: 0.4 }) });

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5003d7ed8bb5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
