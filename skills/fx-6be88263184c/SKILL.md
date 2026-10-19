---
name: fx-6be88263184c
description: "Recreate Keyboard skip-link visual exposure from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyboard skip-link visual exposure

Use the [implementation guide](../../documentation/fx-6be88263184c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/app/layout.tsx) around lines 1–48; the excerpt alone may depend on its surrounding state.

Trigger: Source state, hover/focus, or original component lifecycle. Target: `a[href="#intro"]`.

- Keyboard focus changes sr-only link to fixed foreground control top4/left4 with dark ink background and paper text; it jumps to introduction. State-dependent accessibility presentation, no autonomous animation.

Keep the original React / Tailwind CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/interface-utility-motion/fx-6be88263184c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
