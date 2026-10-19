---
name: fx-d86c150d037e
description: "Recreate product section · Product Section from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# product section · Product Section

Use the [implementation guide](../../documentation/fx-d86c150d037e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/product-section.tsx) around lines 122–465; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const scrubDistance = () => Math.max(wrapper.offsetHeight - coveredTail(), 1);
- const scrubTrigger = ScrollTrigger.create({
- start: "top top",
- end: () => `+=${scrubDistance()}`,
- gsap.fromTo(
- ease: "none",
- start: "top bottom",
- end: "top top",
- scrub: 0.85,
- defaults: { ease: "none" },
- start: () =>
- end: () =>
- scrub: 0.9,
- .to(q('[data-film="frame"]'), { scale: 0.964, yPercent: -3 }, 0)
- .to(q('[data-product="recede"]'), { opacity: 0.32 }, 0);
- defaults: { ease: "power2.inOut" },
- start: "top top",
- end: () => `+=${scrubDistance()}`,
- scrub: 0.9,
- // Pin the timeline's duration to exactly 1 so positions are true
- // fractions of the scrub (a timeline otherwise ends at its last
- tl.to({}, { duration: 1 }, 0);
- tl.to(camera, { ...cameraVars(stop.focus), duration: 0.045 }, base);
- tl.to(dim, { opacity: 1, duration: 0.035, ease: "sine.inOut" }, base);
- tl.fromTo(group, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ease: "none" }, base + 0.048);
- tl.fromTo(
- { scaleX: 1, duration: 0.02, ease: "power2.out" },
- tl.fromTo(
- { autoAlpha: 0, y: 18, filter: "blur(6px)" },
- { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.022, ease: "power2.out" },
- tl.to(group, { autoAlpha: 0, duration: 0.015, ease: "power2.in" }, base + 0.095);
- tl.to(camera, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.03 }, base + 0.11);
- tl.to(dim, { opacity: 0, duration: 0.03, ease: "sine.inOut" }, base + 0.11);
- tl.fromTo(
- { autoAlpha: 0, y: 26, filter: "blur(6px)" },

Keep the original GSAP / ScrollTrigger / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-d86c150d037e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
