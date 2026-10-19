---
name: fx-94d8d88d963c
description: "Recreate gallery — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# gallery — original sequence

Use the [implementation guide](../../documentation/fx-94d8d88d963c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/gallery.js) around lines 1–323; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#gw-wall, .gc-media, #cursor, #gw-ambient, #p5-wipe, .pw-seam, .pw-veil`.

- CHAPTER IV — THE ARCHIVE An interactive cinematic wall, not a video gallery.  Three vertical columns of scene cards travel continuously in opposing directions (↑ ↓ ↑), looping seamlessly: each track holds enough duplicate sets to cover the column twice, and the offset wraps on the exact distance between set starts — so the repeat point can never be seen.  Every card is an entry point to the next chapter. Choosing one ignites it, settles the wall around it, and carries the story straight into Chapter V — no modal, no overlay, no interruption. The chosen entry is handed to the transition, so Chapter V can later open on that scene without the interaction logic changing.  Nothing is hardcoded: the wall is generated from ARCHIVE, and each entry gains its final clip by setting `src` — mountMedia() already handles both states. ═══════════════════════════════════════════════════════════════
- export const ARCHIVE = [
- const MOTION = [
- const FRAG = `#version 300 es
- { scale: 1.06, duration: 0.75, ease: "power2.out", overwrite: "auto" });
- if (g) g.to(wipe, { opacity: 0, duration: 0.9, ease: "power2.inOut",
- g.fromTo(seam, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.55, ease: "power3.in" });
- g.fromTo(veil, { scaleY: 0 }, { scaleY: 1, duration: 0.6, delay: 0.4, ease: "power2.inOut", onComplete: done });
- g.to(seam, { opacity: 0, duration: 0.4, delay: 0.55 });

Keep the original React / GSAP / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-94d8d88d963c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
