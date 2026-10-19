---
name: fx-6940142545e5
description: "Recreate main · chapter Scene from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · chapter Scene

Use the [implementation guide](../../documentation/fx-6940142545e5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 294–387; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `img, video`.

- gsap.set(film, { clipPath: archClip });
- ScrollTrigger.create({ trigger: ch, start: () => `top bottom+=${vh()}`, once: true, onEnter: () => $$('video', ch).forEach(loadVideo) });
- gsap.fromTo([...arches, film], { y: H * 0.18 }, {
- y: 0, ease: 'none',
- scrollTrigger: { trigger: ch, start: 'top bottom', end: 'top top', scrub: 0.8 },
- defaults: { ease: 'none' },
- start: 'top top',
- end: () => `+=${total}`,
- scrub: 0.8,
- tl.fromTo(film, { clipPath: archClip }, { clipPath: fullClip, duration: OPEN * 0.55, ease: 'power2.inOut' }, 0)
- .fromTo(media, { scale: 1.28 }, { scale: 1.02, duration: OPEN * 0.8, ease: 'power2.out' }, 0);
- tl.to(a, { xPercent: i ? 45 : -45, scale: 0.9, opacity: 0, duration: OPEN * 0.42, ease: 'power2.in' }, OPEN * 0.04);
- tl.fromTo(burn, { opacity: 0, xPercent: -14 }, { opacity: isSun ? 1 : 0.85, xPercent: 0, duration: OPEN * 0.14, ease: 'power2.out' }, OPEN * 0.3)
- .to(burn, { opacity: 0, xPercent: 14, duration: OPEN * 0.26, ease: 'power2.inOut' }, OPEN * 0.44)
- .fromTo(bars, { scaleY: 0 }, { scaleY: 1, duration: OPEN * 0.2, ease: 'power3.out' }, OPEN * 0.46)
- .fromTo(kanji, { x: W * 0.32, opacity: 0 }, { x: 0, opacity: 1, duration: OPEN * 0.36, ease: 'power3.out' }, OPEN * 0.5)
- .fromTo(en, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: OPEN * 0.2, ease: 'power2.out' }, OPEN * 0.66);
- tl.to({}, { duration: OPEN * 0.1 });
- total = tl.duration();
- tl.to(track, { x: -SLIDE, duration: SLIDE }, OPEN)
- .to(media, { xPercent: 14, duration: W, ease: 'none' }, OPEN)
- .to(kanji, { x: -W * 0.28, duration: W, ease: 'none' }, OPEN)
- .to(bars, { scaleY: 0, duration: W * 0.5, ease: 'power1.in' }, OPEN + W * 0.2);
- tl.fromTo(frame, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: W * 0.32, ease: 'power3.out' }, enter + W * 0.12);
- if (inner) tl.fromTo(inner, { xPercent: -7, scale: 1.18 }, { xPercent: 7, scale: 1.08, duration: cross }, enter);
- total = Math.max(total, tl.duration());
- // masked line reveals for copy inside the sideways strip

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-6940142545e5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
