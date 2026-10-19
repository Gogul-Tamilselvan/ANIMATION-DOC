---
name: fx-e1f75c9e27b8
description: "Recreate Button — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Button — original sequence

Use the [implementation guide](../../documentation/fx-e1f75c9e27b8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/ui/Button.tsx) around lines 1–92; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Design-system Button — the interaction standard for every CTA on the site. Interaction language (recreated from scratch, PillNav as benchmark):   · circular fill expands from the bottom of the pill on hover   · label rolls up, replacement rolls in from below   · optional trailing arrow rotates -45° on hover   · magnetic pull on fine pointers All motion is transform-only (GPU), respects prefers-reduced-motion, and degrades to plain taps on touch devices.
- const bx = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
- const by = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-e1f75c9e27b8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
