---
name: fx-526bd1e2e222
description: "Recreate main · reveal On Enter from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · reveal On Enter

Use the [implementation guide](../../documentation/fx-526bd1e2e222.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 399–407; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const lines = blocks.flatMap(el => SplitText.create(el, { type: 'lines', mask: 'lines' }).lines);
- const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 82%', toggleActions: 'play none none reverse' } });
- if (lines.length) tl.from(lines, { yPercent: 110, duration: 1, stagger: 0.06, ease: 'power3.out' });
- $$('.frame', panel).forEach(f => tl.fromTo(f, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.out' }, 0));

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-526bd1e2e222/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
