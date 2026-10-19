---
name: fx-c87e34a5737d
description: "Recreate Hero Canvas — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero Canvas — original sequence

Use the [implementation guide](../../documentation/fx-c87e34a5737d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/hero/HeroCanvas.tsx) around lines 1–158; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- The cinematic centrepiece. On desktop it paints the scroll-scrubbed frame sequence onto a DPR-aware canvas with a "cover" fit so the ultrawide footage fills any viewport. On mobile / reduced-motion it degrades to a muted, autoplaying `<video>` so we never ship 13MB of frames to a phone.  Drawing is imperative (via ref) so the parent's single ScrollTrigger can drive it without React re-renders on every frame.

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-c87e34a5737d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
