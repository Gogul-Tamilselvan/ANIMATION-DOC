---
name: fx-146c281bea9e
description: "Recreate Name Strip — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Name Strip — original sequence

Use the [implementation guide](../../documentation/fx-146c281bea9e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/name/NameStrip.tsx) around lines 1–255; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- PAGE 03 — THE MOVING POSTER A second, near-black sheet torn along both edges, with the identity drifting slowly left to right across it and the cut-out standing still in front.  The whole section is built on one contrast: **the type moves, the person does not.** The portrait gets an entrance and then holds absolutely steady while the poster behind it keeps travelling. Animate both and it turns into a carousel; animate neither and it is a photograph.  Layering is the other half of it — black paper, then the moving type, then the cut-out on top with transparent surroundings, so the letters genuinely pass *behind* the body rather than being covered by a rectangle. The type is sized so a copy runs about 1.3 screens wide: past the edges on both sides, as a poster should be, while still leaving most of the phrase readable at any moment.  See `.marquee-track` in globals.css for why the drift is a CSS animation and not a JS one — it is entirely about the phase surviving scroll, resize and re-render.
- const CYCLE = '22s'
- const COPIES = 3
- const BOTTOM_SEED = 31
- const BOTTOM_ROUGH = 0.7
- const BAND = 112
- const BAND_CSS = 'clamp(2.5rem, 7.5vw, 8.125rem)'
- transition={reduced ? { duration: 0 } : { duration: 1.1, delay: 0.1, ease: ease.paper }}

Keep the original React / Framer Motion / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-146c281bea9e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
