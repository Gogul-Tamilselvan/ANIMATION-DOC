---
name: fx-65a7eb8004d0
description: "Recreate Scroll Reveal · Scroll Reveal from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scroll Reveal · Scroll Reveal

Use the [implementation guide](../../documentation/fx-65a7eb8004d0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/ScrollReveal.tsx) around lines 42–102; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const draw = useTransform(scrollYProgress, DRAW, [0, 1])
- const inkFade = useTransform(scrollYProgress, [DRAW[0], DRAW[0] + 0.04], [0, 1])
- const inkY = useTransform(scrollYProgress, DRAW, [-7, 0])
- const markIn = useTransform(scrollYProgress, MARK, [0, 1])
- const markScale = useTransform(scrollYProgress, MARK, [0.7, 1])
- const nameIn = useTransform(scrollYProgress, [NAME[0], NAME[1] - 0.02], [0, 1])
- const nameY = useTransform(scrollYProgress, NAME, ['108%', '0%'])
- style={{ opacity: inkFade, y: reduced ? 0 : inkY }}
- the last stroke to appear without any second timeline. */}
- stroke="var(--color-ink)"
- strokeWidth="3.4"
- strokeLinecap="round"
- strokeLinejoin="round"
- style={{ opacity: markIn, scale: reduced ? 1 : markScale, originX: 0.5, originY: 0.5 }}
- style={{ opacity: nameIn, y: reduced ? '0%' : nameY }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-65a7eb8004d0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
