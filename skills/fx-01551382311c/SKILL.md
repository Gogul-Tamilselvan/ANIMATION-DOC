---
name: fx-01551382311c
description: "Recreate Scroll Reveal — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scroll Reveal — original sequence

Use the [implementation guide](../../documentation/fx-01551382311c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/ScrollReveal.tsx) around lines 1–102; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Scroll progress across the hero, and where each beat sits inside it. The whole choreography is done by 60%, so nobody is still scrubbing an arrow while the cover is halfway off the screen.    0.12 → 0.39   the arrow draws   0.39 → 0.45   the triangle lands   0.45 → 0.60   the name rises
- const draw = useTransform(scrollYProgress, DRAW, [0, 1])
- const inkFade = useTransform(scrollYProgress, [DRAW[0], DRAW[0] + 0.04], [0, 1])
- const inkY = useTransform(scrollYProgress, DRAW, [-7, 0])
- const markIn = useTransform(scrollYProgress, MARK, [0, 1])
- const markScale = useTransform(scrollYProgress, MARK, [0.7, 1])
- const nameIn = useTransform(scrollYProgress, [NAME[0], NAME[1] - 0.02], [0, 1])
- const nameY = useTransform(scrollYProgress, NAME, ['108%', '0%'])

Keep the original React / Framer Motion / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-01551382311c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
