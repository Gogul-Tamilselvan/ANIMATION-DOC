---
name: fx-4605496d1df6
description: "Recreate Hero Typography — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero Typography — original sequence

Use the [implementation guide](../../documentation/fx-4605496d1df6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/HeroTypography.tsx) around lines 1–56; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry / visibility. 

- The title block. One font-size is declared on `.lockup` and everything else — eyebrow, year, face slot, tracking — is stated in em against it, so the whole thing scales as a single drawn object.  On desktop the label row is out of flow deliberately: it must not be able to widen the block. The block's width is the word's width and nothing else, which is what keeps DESIGNER / ILLUSTRATOR flush with the P and 2026 flush with the final O at every viewport. On phones it drops back into flow — see `.lockup` in globals.css for why.
- transition={reduced ? { duration: 0 } : { duration: 0.9, delay: cue.eyebrow, ease: ease.paper }}
- transition={reduced ? { duration: 0 } : { duration: 0.85, delay: cue.year, ease: ease.paper }}

Keep the original React / Framer Motion / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-4605496d1df6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
