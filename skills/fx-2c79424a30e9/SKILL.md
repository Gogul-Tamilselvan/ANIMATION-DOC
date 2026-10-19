---
name: fx-2c79424a30e9
description: "Recreate Lightbox — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lightbox — original sequence

Use the [implementation guide](../../documentation/fx-2c79424a30e9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/studio/Lightbox.tsx) around lines 1–103; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- The larger view. Deliberately not a modal system — one overlay, the same Polaroid at a size you can actually look at, Escape or a click outside to dismiss. When there is a real work section, `PolaroidCard` takes an `href` instead and this never opens.  It still does the three things a dialog has to do: it traps nothing but takes focus, it restores focus to the card that opened it, and it stops the page scrolling underneath.
- transition={reduced ? { duration: 0 } : { duration: 0.4, ease: ease.soft }}
- transition={reduced ? { duration: 0 } : { duration: 0.5, ease: ease.paper }}

Keep the original React / Framer Motion / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-2c79424a30e9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
