---
name: fx-eedca1b581f5
description: "Recreate hero section · Hero Section from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# hero section · Hero Section

Use the [implementation guide](../../documentation/fx-eedca1b581f5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/hero-section.tsx) around lines 24–411; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- * Loop→scrub handoff state. `base` is the film time captured the moment
- const scrubStateRef = useRef<{ base: number | null; target: number }>({
- gsap.to(ray, {
- duration: 10 + index * 3,
- repeat: -1,
- yoyo: true,
- ease: EASE.ambient,
- gsap.to(q('[data-hero="glow"]'), {
- duration: 12,
- repeat: -1,
- yoyo: true,
- ease: EASE.ambient,
- transformOrigin: "35% 60%",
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
- gsap.set(entranceTargets, { autoAlpha: 1, clearProps: "transform,filter" });
- // Entrance: headline rises out of its masks line by line, then
- delay: ENTRANCE.delay,

Keep the original GSAP / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-eedca1b581f5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
