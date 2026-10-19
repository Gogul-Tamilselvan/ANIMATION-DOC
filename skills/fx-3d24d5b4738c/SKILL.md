---
name: fx-3d24d5b4738c
description: "Recreate main · awaken Scene from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · awaken Scene

Use the [implementation guide](../../documentation/fx-3d24d5b4738c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 517–593; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- ctx.drawImage(a, ...rect);
- ctx.drawImage(b, ...rect);
- ScrollTrigger.create({ trigger: sec, start: () => `top bottom+=${vh() * 3}`, once: true, onEnter: loadSequence });
- defaults: { ease: 'none' },
- trigger: sec, start: 'top top', end: '+=460%', pin: true, scrub: 0.6,
- tl.to(state, { pos: 1, duration: 1, onUpdate: draw }, 0)
- .fromTo('.awaken__meter i', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
- .fromTo('.awaken .letterbox i', { scaleY: 0 }, { scaleY: 1, duration: 0.05, ease: 'power2.out' }, 0);
- tl.fromTo(subs[k], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.03 }, from)
- .to(subs[k], { opacity: 0, y: -8, duration: 0.03 }, to);
- tl.fromTo('.awaken .burn', { opacity: 0 }, { opacity: 0.9, duration: 0.04, ease: 'power2.out' }, 0.47)
- .to('.awaken .burn', { opacity: 0, duration: 0.08 }, 0.52)
- .fromTo('.awaken__gear', { opacity: 0, scale: 1.25, letterSpacing: '0.2em' }, { opacity: 1, scale: 1, letterSpacing: '0.01em', duration: 0.08, ease: 'power3.out' }, 0.86)
- .fromTo('.awaken__jp', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.05, ease: 'power2.out' }, 0.88);

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-3d24d5b4738c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
