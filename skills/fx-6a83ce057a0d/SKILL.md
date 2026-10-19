---
name: fx-6a83ce057a0d
description: "Recreate Connect — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Connect — original sequence

Use the [implementation guide](../../documentation/fx-6a83ce057a0d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Connect/Connect.tsx) around lines 1–221; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- LET'S CONNECT — the closing chapter (Patta "Let's connect" as the mood reference: curved panel row, floating perspective, calm typography). Our take: five memory panels on a shallow 3D arc that lean with the cursor and breathe on idle; the site-wide Button carries the CTA; social cards use the same circle-fill + roll language as the nav.
- const PANELS = [
- const SOCIALS = [
- duration: 0.9,
- ease: EASE.outExpo,
- stagger: 0.09,
- duration: 1.1,
- ease: EASE.outExpo,
- stagger: { each: 0.08, from: "center" },
- duration: 0.8,
- ease: EASE.outExpo,
- stagger: 0.07,
- duration: 3 + (i % 3) * 0.7,
- ease: "sine.inOut",
- rx: gsap.quickTo(p, "rotationX", { duration: 0.9, ease: "power3.out" }),
- add: gsap.quickTo(p, "rotationY", { duration: 0.9, ease: "power3.out" }),

Keep the original React / GSAP / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-6a83ce057a0d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
