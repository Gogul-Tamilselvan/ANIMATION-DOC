---
name: fx-843f7886e925
description: "Recreate becoming — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# becoming — original sequence

Use the [implementation guide](../../documentation/fx-843f7886e925.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/becoming.js) around lines 1–371; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `.bec-pin, #bec-train, #bec-row-wrap, #bec-row, #bec-train .bec-frame, .bec-card, #bec-atmos, #bec-title, #bec-media, #bec-video, .bec-chain--swing, .bec-chain--slide`.

- CHAPTER III — THE BECOMING One pinned scroll track, four distinct movements, all pure functions of a spring-smoothed progress value:  0.00–0.34  a diagonal train of four placeholder scene-frames glides from lower-right to upper-left — travelling through a timeline of memories; per-frame depth (speed, scale) keeps it dimensional 0.34–0.66  a different movement entirely: four frames aligned in a single horizontal row sweep left → right across the middle of the screen, each card lifting as it crosses the centre of frame 0.64–0.80  darkness settles, the chapter title breathes in 0.78–1.00  the transformation media placeholder: a pinned, scroll-scrubbed cinematic frame with timecode and a molten scrub rail — wired so the final footage drops into MEDIA.videoSrc later without touching the interaction logic ═══════════════════════════════════════════════════════════════
- const BEATS = {
- export const IMAGES = [
- export const MEDIA = {
- duration: 21,                    /* replaced by the real duration  */
- const TRAIN = [
- const TRAVEL = { x: -178, y: -166 };  /* total drift in vw/vh at p=1 */

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-843f7886e925/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
