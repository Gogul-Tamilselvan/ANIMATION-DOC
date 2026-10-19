---
name: fx-e607df3e78e9
description: "Recreate Skills Grid — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Skills Grid — original sequence

Use the [implementation guide](../../documentation/fx-e607df3e78e9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/intro/SkillsGrid.tsx) around lines 1–80; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- Three across, two down, exactly as in the reference — and the grid geometry is unchanged from when these were placeholders, so nothing above or below it moved when the real artwork landed.  The logos ARE the elements. No tile, no card, no invented container: each file carries its own background treatment and keeps it, which is why the set is deliberately not uniform — four rounded tiles, one square black tile, one bare glyph. Brand colour is untouched and there is no filter on any of them.  Every cell is a square and every logo is contained inside it, so they share a footprint without any of them being stretched. `scale` is the one exception, and it is optical rather than dimensional: a bare glyph at the same height as a filled tile reads slightly smaller than it measures.
- ? { duration: 0 }
- : { duration: 0.6, delay: 0.42 + i * 0.055, ease: ease.paper },

Keep the original React / Framer Motion / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-e607df3e78e9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
