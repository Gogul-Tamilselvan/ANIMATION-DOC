---
name: fx-e1915021f4a9
description: "Recreate Animated Portfolio — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated Portfolio — original sequence

Use the [implementation guide](../../documentation/fx-e1915021f4a9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/AnimatedPortfolio.tsx) around lines 1–146; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- PORTFOLIO Two things are happening here.  1. THE ASSEMBLY. Each letter exists first as a ghost — a 7% grey proof of    the whole word, printed before anything else — and then the solid letter    is struck over it: faint, drifting, blurred, then black and still. That    is the sequence the brief asks for, and it is also what a poster coming    off a press actually looks like. The word finishes assembling with a hole    where the O should be; the face is placed into it a beat later.  2. THE HOLE. The face is not positioned over the word — it IS a glyph in it.    Its slot is an inline-block of zero height, so its bottom edge lands    exactly on the text baseline, and the illustration is hung off that edge    in em: 1.27em wide, 1.69em tall, dropping 0.354em below the baseline.    Those three numbers are measured off the reference artwork and live in    config/tokens.ts. Because they are em, the face cannot drift out of the    word at any viewport, and swapping in the final illustration moves    nothing.
- ? { duration: 0 }
- duration: 0.92,
- ease: ease.paper,

Keep the original React / Framer Motion / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-e1915021f4a9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
