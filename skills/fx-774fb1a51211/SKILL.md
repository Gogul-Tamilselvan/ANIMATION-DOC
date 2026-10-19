---
name: fx-774fb1a51211
description: "Recreate Work — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Work — original sequence

Use the [implementation guide](../../documentation/fx-774fb1a51211.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Work/Work.tsx) around lines 1–206; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Featured Work — the curved project track (02_UX_AND_INTERACTIONS.md §3.3). Desktop: the section pins and vertical scroll scrubs the cards along a perspective arc — center card frontal, neighbours rotate away and recede. Touch / reduced motion: a native horizontal snap row, same cards.
- const SPREAD = 330; /* px between card centers on the arc */
- const PIN_PER_CARD = 210;
- scrub: 0.65,
- duration: 0.9,
- ease: EASE.outExpo,
- stagger: 0.09,

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-774fb1a51211/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
