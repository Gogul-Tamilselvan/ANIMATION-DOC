---
name: fx-ce089e82a0f5
description: "Recreate Masked hero headline and blur stagger from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Masked hero headline and blur stagger

Use the [implementation guide](../../documentation/fx-ce089e82a0f5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/hero-section.tsx) around lines 136–192; the excerpt alone may depend on its surrounding state.

Trigger: Intro completion / media readiness. 

- gsap.set(entranceTargets, { autoAlpha: 1, clearProps: "transform,filter" });
- // Entrance: headline rises out of its masks line by line, then
- delay: ENTRANCE.delay,
- defaults: { duration: ENTRANCE.duration, ease: EASE.out },
- timeline.fromTo(
- { yPercent: REVEAL.yPercent, filter: `blur(${REVEAL.blur}px)` },
- filter: "blur(0px)",
- clearProps: "filter",
- duration: REVEAL.duration,
- stagger: REVEAL.stagger,
- ease: "power3.out",
- ENTRANCE.stagger,
- timeline.fromTo(
- { autoAlpha: 0, y: ENTRANCE.y, filter: `blur(${ENTRANCE.blur}px)` },
- { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter" },
- (index + 2) * ENTRANCE.stagger,

Keep the original GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-ce089e82a0f5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
