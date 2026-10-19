---
name: fx-f1cf7fe3ceee
description: "Recreate Certifications — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Certifications — original sequence

Use the [implementation guide](../../documentation/fx-f1cf7fe3ceee.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Certifications/Certifications.tsx) around lines 1–327; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- CREDENTIALS — pitch-deck cascade, replicated from the supplied reference.  What the reference establishes, and what is reproduced here:   · 16:10 slide panels descending diagonally through the centre on a gentle     S-curve, each rotated 4–14° in alternating directions   · panels overlap so each one's UPPER-LEFT stays exposed — which is exactly     where the reference places its section number and title   · colour rhythm: near-black → white → near-black → VERMILION brand panel     → white → near-black → white, on a warm light-grey ground   · tiny mono section numbers, oversized condensed uppercase titles,     ghosted metric numerals, small right-hand text columns   · a structural INTRODUCTION panel and a brand wordmark panel sit inside     the sequence, as in the reference deck  Interaction: scroll drives the cascade. Panels travel down the arc, rotation and scale ease as they move, the centre panel becomes dominant, passed panels exit downward. Text never collides: waiting panels expose only their identity band; full detail renders on the focused panel, which nothing sits in front of.
- const STEP_VH = 0.7;
- const ENTER_X = 118; /* % of panel width — a waiting panel sits off-RIGHT */
- const ENTER_Z = -150; /* px of depth on approach, flattening to 0 at centre */
- const BACK_Z = -520; /* px — how far a passed credential recedes */
- const BACK_SCALE = 0.2; /* how much it shrinks on the way back */
- const BACK_MIN_OP = 0.18; /* it fades into the background, never to nothing */
- const CULL_IN = 1.25; /* incoming panels beyond this are off-stage */
- const CULL_BACK = 3.2; /* passed panels linger as depth layers this far back */
- const TONE = ["dark", "light", "dark", "light", "dark"] as const;
- scrub: 0.5,
- if (lenis) lenis.scrollTo(y, { duration: 1 });
- duration: 0.8,
- ease: EASE.outExpo,
- stagger: 0.08,
- duration: 0.85,
- ease: EASE.outExpo,

Keep the original React / GSAP / ScrollTrigger / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-f1cf7fe3ceee/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
