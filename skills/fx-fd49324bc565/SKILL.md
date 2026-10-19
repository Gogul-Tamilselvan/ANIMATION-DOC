---
name: fx-fd49324bc565
description: "Recreate shop · panel For from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · panel For

Use the [implementation guide](../../documentation/fx-fd49324bc565.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 227–233; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.fromTo(node, { xPercent: dir > 0 ? 100 : -100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, ease: 'luxIO' });
- gsap.fromTo($$('.mn-item, .mn-lead', node), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'luxOut', stagger: 0.035, delay: 0.08 });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-fd49324bc565/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
