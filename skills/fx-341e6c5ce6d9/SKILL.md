---
name: fx-341e6c5ce6d9
description: "Recreate Mission-complete slow camera push and held typography from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Mission-complete slow camera push and held typography

Use the [implementation guide](../../documentation/fx-341e6c5ce6d9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/footer-section.tsx) around lines 118–148; the excerpt alone may depend on its surrounding state.

Trigger: Final chapter progress. 

- defaults: { ease: "power2.out" },
- start: "top top",
- end: () => `+=${scrubDistance()}`,
- scrub: 0.9,
- // Pin duration to 1 so positions are true fractions of the scrub.
- tl.to({}, { duration: 1 }, 0);
- tl.to(q('[data-footer="camera"]'), { scale: 1.02, ease: "none", duration: 1 }, 0);
- tl.fromTo(
- { yPercent: REVEAL.yPercent, filter: `blur(${REVEAL.blur}px)` },
- { yPercent: 0, filter: "blur(0px)", duration: 0.08, stagger: 0.025 },
- tl.fromTo(
- { autoAlpha: 0, y: 26, filter: "blur(6px)" },
- { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.06 },

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-341e6c5ce6d9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
