---
name: fx-055be7d99a46
description: "Recreate Experience — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Experience — original sequence

Use the [implementation guide](../../documentation/fx-055be7d99a46.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Experience/Experience.tsx) around lines 1–309; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- EXPERIENCE — centred stacked panel composition.  Corrections applied from review:   · The stack is the HERO VISUAL and sits in the CENTRE of the viewport —     not small cards on the right, not a timeline, not a carousel.   · Panels are WIDE, SHORT boards (≈72vw × 150–170px), sharp-edged and     perspective-distorted — physical sheets, not rounded app cards.   · Depth stack recedes up-and-back on a diagonal; the active board is     closest, largest, sharpest. Exit travels down + back + blur + fade.   · TEXT NEVER COLLIDES: waiting boards render identity only (year · role ·     company). Description and skills exist ONLY on the active board.   · Scroll physics: scroll → target progress → rAF interpolation →     transforms. Never bound directly to raw scroll position.   · One curated colour per board; white gallery background.
- const STEP_VH = 0.62;
- const DEPTH = 3; /* panels rendered behind the active one — depth/context */
- const UP = 74; /* each waiting panel sits this much higher */
- const RIGHT = 26; /* …and this much further right → diagonal */
- const BACK = 96; /* …and this much deeper in Z */
- const TILT = 6; /* rotateX on the stage: the trapezoid read */
- scrub: 0.5,
- if (lenis) lenis.scrollTo(y, { duration: 1 });
- rx = gsap.quickTo(stage, "rotationX", { duration: 1, ease: "power3.out" });
- ry = gsap.quickTo(stage, "rotationY", { duration: 1, ease: "power3.out" });
- duration: 0.9,
- ease: EASE.outExpo,
- stagger: 0.09,
- duration: 0.85,
- ease: EASE.outExpo,

Keep the original React / GSAP / ScrollTrigger / Three.js / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-055be7d99a46/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
