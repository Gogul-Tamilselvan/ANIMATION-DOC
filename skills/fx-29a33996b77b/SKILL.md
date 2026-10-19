---
name: fx-29a33996b77b
description: "Recreate Storm Layer — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Storm Layer — original sequence

Use the [implementation guide](../../documentation/fx-29a33996b77b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/finale/StormLayer.tsx) around lines 1–53; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- The gathering storm: heavy, slowly drifting cloud masses with blue lightning flashing deep *within* them. `flash()` pulses an internal glow (the orchestrator fires full bolts separately via the shared LightningLayer). CSS-driven for a rock-steady 60fps; overall intensity is controlled by the parent's opacity.
- duration: 0.08,
- ease: "power1.out",
- onComplete: () => gsap.to(el, { opacity: 0, duration: 0.55, ease: "power2.in" }),

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-29a33996b77b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
