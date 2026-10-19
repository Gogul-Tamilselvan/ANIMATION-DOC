---
name: fx-3a662dfe3fac
description: "Recreate main · open Mega from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · open Mega

Use the [implementation guide](../../documentation/fx-3a662dfe3fac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 617–637; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- if (reduced || !window.gsap) { gsap && gsap.set([megaSheet, megaInner], { opacity: 1 }); return; }
- megaTl.fromTo(megaSheet, { opacity: 0, scaleY: 0.9 }, { opacity: 1, scaleY: 1, duration: 0.38, ease: 'luxIO' }, 0)
- .fromTo($$('.mg-col, .mg-promo', megaInner), { y: 14, opacity: 0 },
- { y: 0, opacity: 1, duration: 0.42, ease: 'luxOut', stagger: 0.05 }, 0.08);

Keep the original GSAP / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-3a662dfe3fac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
