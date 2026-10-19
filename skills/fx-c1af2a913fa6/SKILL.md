---
name: fx-c1af2a913fa6
description: "Recreate Header navigation stagger timing variants from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# Header navigation stagger timing variants

Use the [implementation guide](../../documentation/fx-c1af2a913fa6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 275–305; the excerpt alone may depend on its surrounding state.

Trigger: Header intro state. 

- .nav-side a:nth-child(1) { transition-delay: 0.02s; }
- .nav-side a:nth-child(2) { transition-delay: 0.07s; }
- .nav-side a:nth-child(3) { transition-delay: 0.12s; }
- .nav-side a:nth-child(4) { transition-delay: 0.17s; }
- .nav-side a:nth-child(5) { transition-delay: 0.22s; }
- .nav-side a:nth-child(6) { transition-delay: 0.27s; }
- width: 44px; height: 44px;         /* comfortable touch target */
- opacity: 0; transform: translateY(-10px);
- transition: color 0.3s var(--ease), opacity 0.7s var(--ease), transform 0.7s var(--ease);
- body.is-ready .util { opacity: 1; transform: none; }
- width: 21px; height: 21px;
- fill: none; stroke: currentColor; stroke-width: 1.35;
- transition: transform 0.35s var(--ease);
- .util:hover svg { transform: translateY(-2px); }
- .util-wrap:nth-of-type(1) .util { transition-delay: 0.34s; }
- .util-wrap:nth-of-type(2) .util { transition-delay: 0.39s; }
- .util-wrap:nth-of-type(3) .util { transition-delay: 0.44s; }
- #searchBtn { transition-delay: 0.3s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-c1af2a913fa6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
