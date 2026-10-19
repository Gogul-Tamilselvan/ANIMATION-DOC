---
name: fx-4a67edbe29ea
description: "Recreate Hero — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero — original sequence

Use the [implementation guide](../../documentation/fx-4a67edbe29ea.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/Hero.jsx) around lines 1–363; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `[data-cue]`.

- AUTOPLAY. The opening plays itself and THE VIDEO IS THE CLOCK: it plays  natively and continuously (never seeked — seeking is what stutters), and  progress p is read back from video.currentTime (AUTOPLAY in  content/film.js). No player chrome: just the film and its titles.  The notes below describe the original scroll-driven design; everything  downstream of `p` (cues, curtain, letterbox) is unchanged.  HOW THE SCROLL → FILM TIMELINE WORKS (original design)   1. The hero is a tall track (8 screens desktop / 7 mobile) with a sticky,     full-viewport stage inside. Native scroll moves through the track; the     stage never moves. Native scroll means native touch, momentum, keyboard     and accessibility all keep working — nothing is hijacked.   2. Every frame (one requestAnimationFrame loop for the whole hero):        target  = scrollY within the track / scrollable length      (0 → 1)       p      += (target − p) · (1 − e^(−k·dt))                  ← damping      `p` is a critically-damped follower of the real scroll position.     Wheel "notches" and trackpad jitter get absorbed into one continuous     glide; it is frame-rate independent (same feel at 60 and 120 Hz).   3. The film time is NOT p × duration. It is looked up through SCRUB_MAP     (content/film.js), an edit-decision-list that decides how much scroll     each part of the reel gets: darkness first, the world at pace, and a     long, slow final reveal.        videoTime = piecewise(SCRUB_MAP, p)   4. VideoController.seek(videoTime) snaps to the nearest frame and only     issues a new seek once the previous one has landed — the decoder never     falls behind, so scrubbing stays locked to your finger.   5. Everything else — curtain, letterbox, text cues, light leaks, HUD —     is a pure function of `p` (and of videoTime for cut-synced effects),     written as CSS custom properties. Scroll up, and it all runs backwards.
- const S = {

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-4a67edbe29ea/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
