---
name: fx-9892fda20ec0
description: "Recreate shop · reveal Page from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · reveal Page

Use the [implementation guide](../../documentation/fx-9892fda20ec0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 299–313; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var tl = gsap.timeline({ defaults: { ease: 'luxOut' } });
- tl.fromTo('#shopHeader', { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.65, ease: 'luxIO' }, 0);
- tl.fromTo(band, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'luxIO' }, 0.12)
- .fromTo('.sh-band img', { scale: 1.12 }, { scale: 1, duration: 1.9, ease: 'power2.out' }, 0.12);
- tl.fromTo($$('.sh-band-copy > *'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.09 }, 0.5);
- if (head.length) tl.fromTo(head, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 }, 0.28);

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-9892fda20ec0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
