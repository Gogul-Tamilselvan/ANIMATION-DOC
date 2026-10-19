---
name: fx-49db5a549bc4
description: "Recreate main · close Mega from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · close Mega

Use the [implementation guide](../../documentation/fx-49db5a549bc4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 638–696; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- megaTl.to($$('.mg-col, .mg-promo', megaInner), { y: 8, opacity: 0, duration: 0.2, ease: 'sine.in', stagger: 0.02 }, 0)
- .to(megaSheet, { opacity: 0, scaleY: 0.94, duration: 0.26, ease: 'luxIO' }, 0.05);

Keep the original GSAP / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-49db5a549bc4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
