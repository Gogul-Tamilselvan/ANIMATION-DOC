---
name: fx-e74ebd8914a5
description: "Recreate footer section · Footer Section from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# footer section · Footer Section

Use the [implementation guide](../../documentation/fx-e74ebd8914a5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/footer-section.tsx) around lines 64–380; the excerpt alone may depend on its surrounding state.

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
- gsap.to(q('[data-footer="float"]'), {
- duration: 3.8,
- repeat: -1,
- yoyo: true,
- ease: "sine.inOut",
- gsap.to(q('[data-footer="title-glow"]'), {
- opacity: 0.85,
- duration: 2.6,
- repeat: -1,
- yoyo: true,
- ease: "sine.inOut",
- gsap.to(ray, {
- opacity: 0.5,

Keep the original GSAP / ScrollTrigger / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-e74ebd8914a5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
