---
name: fx-6f428e39c273
description: "Recreate Elastic magnetic links from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Elastic magnetic links

Use the [implementation guide](../../documentation/fx-6f428e39c273.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/page.tsx) around lines 63–123; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll. 

- Pointer displacement attracts over.5s; leave springs to origin.8s elastic.out(1,.4).

Keep the original React / GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-6f428e39c273/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
