---
name: fx-465b94c93d06
description: "Recreate Hero Intro Stage · Hero Intro Stage from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero Intro Stage · Hero Intro Stage

Use the [implementation guide](../../documentation/fx-465b94c93d06.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/HeroIntroStage.tsx) around lines 21–51; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const reveal = useTransform(journey, (s) => ramp(-0.62, -0.04, s))
- const scale = useTransform(reveal, (a) => 0.94 + a * 0.06)
- const veil = useTransform(journey, (s) => 1 - ramp(-0.5, -0.06, s))
- style={{ scale, transformOrigin: '50% 38%', willChange: 'transform' }}
- style={{ background: '#f7f7f5', opacity: veil }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-465b94c93d06/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
