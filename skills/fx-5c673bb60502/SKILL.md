---
name: fx-5c673bb60502
description: "Recreate Fade In · Fade In from Portfolio2-main using the preserved source implementation. Use when this exact effect is requested."
---

# Fade In · Fade In

Use the [implementation guide](../../documentation/fx-5c673bb60502.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Portfolio2-main/src/components/FadeIn.tsx) around lines 15–41; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- delay = 0,
- duration = 0.7,
- initial={{ opacity: 0, x, y }}
- whileInView={{ opacity: 1, x: 0, y: 0 }}
- transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-5c673bb60502/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is isolated component verified (demo props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
