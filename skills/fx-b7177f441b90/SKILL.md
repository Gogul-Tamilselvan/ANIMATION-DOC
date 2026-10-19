---
name: fx-b7177f441b90
description: "Recreate About — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# About — original sequence

Use the [implementation guide](../../documentation/fx-b7177f441b90.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/About/About.tsx) around lines 1–160; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- ships the real number: with reduced motion (or no JS) the count-up never runs, and a hardcoded 0 here left those users reading "0+" and "$0K+" permanently
- const MARQUEE_ROWS = [
- const METRICS = [
- duration: 1,
- ease: EASE.outExpo,
- stagger: 0.1,
- reveal(`.${styles.metric}`, band, { stagger: 0.09 });
- duration: 1.4,
- ease: "power2.out",
- { stagger: 0.12 }

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b7177f441b90/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
