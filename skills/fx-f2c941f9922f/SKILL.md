---
name: fx-f2c941f9922f
description: "Recreate Footer — original sequence from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Footer — original sequence

Use the [implementation guide](../../documentation/fx-f2c941f9922f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Footer.tsx) around lines 1–114; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-ft=`.

- The site footer: brand, the chapters, the ways to reach the studio, the channels.
- const SOCIAL_ICON = { youtube: YouTube, instagram: Instagram, threads: Threads, facebook: Facebook } as const
- beat(tl, q('[data-ft="col"]'), { at: [0, 600], dir: 'bottom', amount: 0.4, stagger: 0.08, ease: EASE.settle })
- beat(tl, q('[data-ft="social"]'), { at: [350, 800], dir: 'bottom', amount: 0.3, stagger: 0.06, ease: EASE.soft })
- beat(tl, q('[data-ft="legal"]'), { at: [500, 900], dir: 'fade', ease: EASE.soft })

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f2c941f9922f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
