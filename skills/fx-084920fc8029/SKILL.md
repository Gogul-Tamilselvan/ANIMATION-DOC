---
name: fx-084920fc8029
description: "Recreate Lightning Layer — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lightning Layer — original sequence

Use the [implementation guide](../../documentation/fx-084920fc8029.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/duel/LightningLayer.tsx) around lines 1–172; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- The lightning reveal. A full-screen canvas draws a glowing blue bolt (wide bloom → bright core) with a couple of flicker redraws, while a bloom flash and lens-flare wash the screen. Self-contained; the duel just calls strike().
- duration: 0.5,
- ease: "power2.in",
- duration: 0.05,
- ease: "power1.out",
- gsap.to(flashRef.current, { opacity: 0, duration: 0.55, ease: "power2.in" }),
- duration: 0.08,
- ease: "power1.out",
- gsap.to(flareRef.current, { opacity: 0, duration: 0.6, ease: "power2.in" }),

Keep the original React / GSAP / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-084920fc8029/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
