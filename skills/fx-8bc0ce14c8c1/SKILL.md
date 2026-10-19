---
name: fx-8bc0ce14c8c1
description: "Recreate Animated Face — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Face — original sequence

Use the [implementation guide](../../documentation/fx-8bc0ce14c8c1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/AnimatedFace.tsx) around lines 1–410; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- THE FACE It is the O in PORTF(O)LIO, so it has to carry the weight of a letter and still be a person. Four behaviours, all deliberately under-played:    blink   irregular interval, occasionally doubled, 78ms shut / 130ms open.           Real eyelids close faster than they open, and a metronome blink is           the fastest way to look like a cartoon.   squint  the eyes narrow whenever the mouth smiles. Without it the smile           reads as a mouth changing shape, not as an expression.   dart    the irises drift a couple of units and come back.   track   the irises lean toward the cursor, capped at ~2.6 units — small           enough that nobody notices and everybody feels it.  Every timer is torn down on unmount, and every one is skipped under prefers-reduced-motion, where the face simply sits there and is fine.
- const INK = '#121211'
- const PAPER = '#f3f1eb'
- const lidTransition = { duration: blink ? 0.075 : 0.22, ease: ease.ink }
- <motion.g animate={dart} transition={{ duration: 0.42, ease: ease.paper }}>
- transition={reduced ? { duration: 0 } : { duration: 0.95, delay: cue.face, ease: ease.paper }}
- ? { duration: 0 }
- : { duration: 7.5, repeat: Infinity, ease: ease.breath, delay: cue.face }
- transition={{ duration: 0.4, ease: ease.paper }}
- transition={{ duration: 0.26, ease: ease.soft }}
- transition={{ duration: 0.26, ease: ease.soft }}
- transition={{ duration: 0.35, ease: ease.soft }}
- transition={{ duration: blink ? 0.075 : 0.22, ease: ease.ink }}
- transition={{ duration: blink ? 0.06 : 0.12, ease: ease.ink }}
- transition={{ duration: 0.32, ease: ease.paper }}

Keep the original React / Framer Motion / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-8bc0ce14c8c1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
