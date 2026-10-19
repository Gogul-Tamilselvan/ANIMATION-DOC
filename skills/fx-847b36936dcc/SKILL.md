---
name: fx-847b36936dcc
description: "Recreate main · apply Final State from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · apply Final State

Use the [implementation guide](../../documentation/fx-847b36936dcc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 359–396; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- curtains.style.opacity = 0;
- gsap.set(brand, { clearProps: 'transform' });
- gsap.set(brandSvg, { opacity: 1, scale: 1 });
- gsap.set('#lgMFill', { opacity: 1 });
- if (logoParts.sheen) gsap.set(logoParts.sheen, { opacity: 0 });
- gsap.set(['#lgMStroke', '#lgMHot'], { opacity: 0 });
- gsap.set('#lgRing', { attr: { 'stroke-dashoffset': 0 } });
- gsap.set(['.lg-dia', '.lg-orn'], { scale: 1, opacity: 1 });
- gsap.set('.lg-mah', { y: 0, opacity: 1 });
- gsap.set('.lg-sel', { opacity: 1 });

Keep the original GSAP / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-847b36936dcc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
