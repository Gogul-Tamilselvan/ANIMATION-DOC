---
name: fx-6e6a405f2270
description: "Recreate .product-card interaction from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .product-card interaction

Use the [implementation guide](../../documentation/fx-6e6a405f2270.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.product-card`.

- .product-card { background:var(--cream);color:var(--ink);flex:0 0 calc((100vw - 8vw - 36px)/3);min-width:285px;border:0;text-align:left;padding:17px 18px 21px;scroll-snap-align:center;transition:background .5s;border-radius:5px;overflow:hidden }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6e6a405f2270/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
