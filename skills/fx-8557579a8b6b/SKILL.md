---
name: fx-8557579a8b6b
description: "Recreate Hero — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero — original sequence

Use the [implementation guide](../../documentation/fx-8557579a8b6b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/hero/Hero.tsx) around lines 1–254; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Hero — the master orchestrator.  Flow:   1. Scene One: a black void that preloads the frame sequence.   2. Intro (time-based): the divine glow, atmosphere and first frame fade in,      then the three headline lines reveal with breathing pauses, and finally      the "Scroll to Begin" invitation.   3. Scroll (pinned scrub): scroll position scrubs the film frame-by-frame      with a slow camera push while the headline hands off to the footage.  Mobile / reduced-motion get a lighter path: a muted looping video instead of the frame scrub, and native scrolling.
- const MIN_VOID_MS = 1200;
- const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
- .to(loaderRef.current, { autoAlpha: 0, duration: 1.4, ease: "power1.inOut" }, 0)
- .to(atmosphereRef.current, { autoAlpha: 1, duration: 2.4 }, INTRO.atmosphere)
- { autoAlpha: 1, scale: 1.0, duration: 3.4, ease: "power2.out" },
- .to(navRef.current, { opacity: 0.2, duration: 2.0 }, INTRO.atmosphere)
- .to(navRef.current, { opacity: 1, duration: 2.4 }, INTRO.nav)
- .to(lines[0], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.7 }, INTRO.line1)
- .to(lines[1], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.7 }, INTRO.line2)
- .to(lines[2], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.9 }, INTRO.line3)
- { autoAlpha: 1, duration: 1.6, stagger: 0.15 },
- scrub: 1,
- duration: 0.5,
- gsap.to(navRef.current, { opacity: 1, duration: 0.4, overwrite: true });
- gsap.to(soundRef.current, { autoAlpha: 1, duration: 0.4, overwrite: true });
- ease: "none",
- duration: 1,
- scrub.to(cameraRef.current, { scale: 1.12, ease: "none", duration: 1 }, 0);
- { autoAlpha: 0, yPercent: -8, filter: "blur(12px)", ease: "power1.in", duration: 0.32 },
- scrub.to(indicatorRef.current, { autoAlpha: 0, duration: 0.06 }, 0);
- scrub.to(endFadeRef.current, { opacity: 1, ease: "power1.in", duration: 0.28 }, 0.72);

Keep the original React / GSAP / ScrollTrigger / Three.js / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-8557579a8b6b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
