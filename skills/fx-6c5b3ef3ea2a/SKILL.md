---
name: fx-6c5b3ef3ea2a
description: "Recreate Frame-rate independent video scrub inertia from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Frame-rate independent video scrub inertia

Use the [implementation guide](../../documentation/fx-6c5b3ef3ea2a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/film-section.tsx) around lines 181–212; the excerpt alone may depend on its surrounding state.

Trigger: Scroll target / animation ticker. 

- // The playhead. Scroll sets the target; every rAF tick eases the
- // video's currentTime toward it. The clip is all-intra (every frame a
- // stall — which is what lets this feel like scrubbing a movie rather
- if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
- const target = progressTarget.current * Math.max(video.duration - epsilon, 0);
- scrubTrigger.kill();

Keep the original GSAP / ScrollTrigger / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-6c5b3ef3ea2a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
