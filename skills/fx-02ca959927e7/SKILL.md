---
name: fx-02ca959927e7
description: "Recreate Reversible fractional chapter copy overlay from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Reversible fractional chapter copy overlay

Use the [implementation guide](../../documentation/fx-02ca959927e7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/film-section.tsx) around lines 117–180; the excerpt alone may depend on its surrounding state.

Trigger: Chapter progress. 

- // cover arrives. Fractions of the scrub, so fully reversible.
- defaults: { ease: "power2.out" },
- start: "top top",
- end: () => `+=${scrubDistance()}`,
- scrub: 0.9,
- .fromTo(
- { autoAlpha: 0, y: 22, filter: "blur(6px)" },
- { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.05 },
- .fromTo(
- { yPercent: REVEAL.yPercent, filter: `blur(${REVEAL.blur}px)` },
- { yPercent: 0, filter: "blur(0px)", duration: 0.08, stagger: 0.02 },
- .fromTo(
- { autoAlpha: 0, y: 26, filter: "blur(6px)" },
- { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.06 },
- .fromTo(
- { autoAlpha: 0, y: 24, filter: "blur(5px)" },
- { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.06 },
- .fromTo(
- { autoAlpha: 1, y: 0, duration: 0.05 },
- .to(
- filter: "blur(6px)",
- duration: 0.09,
- stagger: 0.012,
- ease: "power2.in",

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-02ca959927e7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
