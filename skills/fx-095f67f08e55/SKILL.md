---
name: fx-095f67f08e55
description: "Recreate shop · paint Totals from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · paint Totals

Use the [implementation guide](../../documentation/fx-095f67f08e55.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 718–748; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var line = Cart.all().filter(function (l) { return l.k === k; })[0];
- if (!reduced && window.gsap) gsap.to(row, { height: 0, opacity: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0, duration: 0.4, ease: 'luxIO', onComplete: function () { Cart.remove(k); paint(); } });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-095f67f08e55/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
