---
name: fx-9d00ed15d636
description: "Recreate sections — original sequence from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# sections — original sequence

Use the [implementation guide](../../documentation/fx-9d00ed15d636.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/sections.js) around lines 1–424; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `[data-section], .gj-scroll-hint, [data-parallax], [data-progress], [data-sticky], [data-at], [data-until], [data-sweep-host], [data-scrollx], [data-curtain], [data-rail], [data-rail-item], [data-rail-dots]`.

- ========================================================================== Geetha Jewellers — Phase-02 section animation controller (reusable) One controller for every post-hero section instead of per-element listeners (spec §16). A section opts in with `data-section`; its children describe their own entrance with `data-reveal="left|right|up|fade"` and an optional `--d` transition delay. The section gets `.is-in` when ~a quarter of it is visible; scrolling back up past it removes the class again, so the CSS transitions play smoothly in reverse — never a hard reset (spec §5).  `data-parallax="<px>"` on a child adds a gentle scroll-linked drift while the section is on screen. Everything is transform/opacity only, one passive scroll listener, rAF-throttled, and inert under prefers-reduced-motion. ==========================================================================

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-9d00ed15d636/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
