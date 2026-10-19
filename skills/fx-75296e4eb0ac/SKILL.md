---
name: fx-75296e4eb0ac
description: "Recreate Pinned loop-to-scrub cinematic bridge from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Pinned loop-to-scrub cinematic bridge

Use the [implementation guide](../../documentation/fx-75296e4eb0ac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/hero-section.tsx) around lines 69–135; the excerpt alone may depend on its surrounding state.

Trigger: Scroll pin progress. 

- // (pause + scrub, reverse rewinds, returning to rest resumes the
- const scrub = scrubStateRef.current;
- defaults: { ease: "none" },
- start: "top top",
- end: HERO_SCRUB_END,
- scrub: 0.85,
- if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
- if (scrub.base !== null) {
- scrub.base = null;
- if (scrub.base === null) {
- scrub.base = Math.min(video.currentTime, Math.max(video.duration - 0.6, 0));
- scrub.target = scrub.base + filmProgress * (video.duration - 0.08 - scrub.base);
- .to(q('[data-hero="indicator-wrap"]'), { autoAlpha: 0, duration: 0.18 }, 0)
- .to(
- { yPercent: -24, scale: 0.96, autoAlpha: 0, duration: 0.4 },
- .to(q('[data-hero="bridge"]'), { autoAlpha: 1, duration: 0.25 }, 0.35);
- // Underwater inertia on the playhead: lerp toward the scroll target
- if (!video || scrub.base === null || !Number.isFinite(video.duration)) return;
- const diff = scrub.target - video.currentTime;

Keep the original GSAP / ScrollTrigger / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-75296e4eb0ac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
