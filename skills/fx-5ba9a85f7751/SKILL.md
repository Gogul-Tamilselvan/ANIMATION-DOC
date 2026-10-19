---
name: fx-5ba9a85f7751
description: "Recreate Hero sunlight pointer drift from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero sunlight pointer drift

Use the [implementation guide](../../documentation/fx-5ba9a85f7751.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/components/nature/useNatureMotion.ts) around lines 36–45; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer. 

- Pointer maps viewport center to x±17.5/y±12.5 over1.6s with overwrite auto.

Keep the original React / GSAP / ScrollTrigger / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5ba9a85f7751/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
