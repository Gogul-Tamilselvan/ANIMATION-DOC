---
name: fx-2f3f9e3057a9
description: "Recreate Weighted chapter curtain and receding scene from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Weighted chapter curtain and receding scene

Use the [implementation guide](../../documentation/fx-2f3f9e3057a9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/film-section.tsx) around lines 74–116; the excerpt alone may depend on its surrounding state.

Trigger: Chapter entrance and cover. 

- gsap.fromTo(
- ease: "none",
- start: "top bottom",
- end: "top top",
- scrub: 0.85,
- // Recede while the next scene covers us — never a release, only depth.
- defaults: { ease: "none" },
- start: () =>
- end: () =>
- scrub: 0.9,
- .to(q('[data-film="frame"]'), { scale: 0.964, yPercent: -3 }, 0)
- .to(q('[data-film="recede"]'), { opacity: 0.32 }, 0);

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-2f3f9e3057a9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
