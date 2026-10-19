---
name: fx-ac72259451e3
description: "Recreate Experience — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Experience — original sequence

Use the [implementation guide](../../documentation/fx-ac72259451e3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/Experience.tsx) around lines 1–271; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- The director — but the user holds the reins. A single scrubbed ScrollTrigger master maps scroll position onto every cinematic value: the storm builds, the Marvel intro scrubs frame-by-frame, a portal dive carries the camera into the Hero, then the Doom trailer scrubs. Nothing plays on its own.
- const T = {
- defaults: { ease: "none" },
- scrub: 1,
- tl.to(signals, { energy: 1, duration: T.introEnd }, 0);
- tl.fromTo(signals, { marvelOp: 0 }, { marvelOp: 1, duration: 0.55 }, T.introEnd - 0.55);
- tl.to(signals, { energy: 0.28, duration: 0.6 }, T.introEnd);
- tl.to(signals, { marvelT: VIDEO.marvelDur, duration: T.marvelEnd - T.introEnd }, T.introEnd);
- tl.to(signals, { energy: 0.6, duration: 0.5 }, T.marvelEnd);
- tl.to(signals, { portal: 1, duration: 1.0, ease: "power1.in" }, T.portalStart);
- tl.to(signals, { dolly: 1, duration: 1.1 }, T.portalStart);
- tl.to(signals, { marvelOp: 0, duration: 0.2 }, T.heroEnter - 0.15); // masked by portal whiteout
- tl.to(signals, { header: 1, duration: 0.7 }, T.heroEnter + 0.05); // website chrome enters
- tl.to(signals, { portal: 0, duration: 0.9, ease: "power1.out" }, T.heroEnter + 0.2);
- tl.to(signals, { dolly: 0, duration: 1.0 }, T.heroEnter + 0.2);
- tl.to(signals, { energy: 0.12, duration: 0.8 }, T.heroEnter + 0.3);
- tl.to(signals, { heroOp: 1, duration: 0.3, ease: "power2.out" }, T.videoStart);
- tl.to(signals, { energy: 0.15, duration: 0.6 }, T.videoStart);
- tl.to(signals, { heroT: VIDEO.heroDur, duration: T.videoEnd - T.videoStart }, T.videoStart);
- tl.to(signals, { energy: 0.13, duration: 0.8 }, T.videoEnd);
- tl.to(signals, { heroOp: 0, duration: 1.0, ease: "power2.in" }, T.showcaseStart);
- tl.to(signals, { showcase: 1, duration: T.showcaseEnd - T.showcaseStart, ease: "none" }, T.showcaseStart);
- tl.to(signals, { energy: 0.22, duration: 1.2, ease: "power1.out" }, T.showcaseStart);
- tl.to(signals, { showcase: 0, duration: 0.9, ease: "power2.inOut" }, T.storyStart);
- tl.to(signals, { story: 1, duration: T.storyEnd - T.storyStart, ease: "none" }, T.storyStart);
- tl.to(signals, { energy: 0.18, duration: 1.0, ease: "power1.inOut" }, T.storyStart);
- tl.to(signals, { reel: 1, duration: T.reelEnd - T.reelStart, ease: "none" }, T.reelStart);
- tl.to(signals, { energy: 0.19, duration: 1.4, ease: "power1.out" }, T.reelStart); // green travel haze (no strikes)
- tl.to(signals, { finale: 1, duration: T.finaleFadeEnd - T.finaleStart, ease: "power2.out" }, T.finaleStart);
- tl.to(signals, { energy: 0.15, duration: 1.6, ease: "power1.inOut" }, T.finaleStart); // calm ending atmosphere
- tl.to(signals, { finaleT: VIDEO.finaleDur, duration: T.finaleScrubEnd - T.finaleScrubStart, ease: "none" }, T.finaleScrubStart);
- tl.to(signals, { finale: 0, duration: 0.9, ease: "power2.inOut" }, T.mcuStart - 0.2); // battle fades into the timeline artwork
- tl.to(signals, { mcu: 1, duration: T.mcuEnd - T.mcuStart, ease: "none" }, T.mcuStart);
- tl.to(signals, { energy: 0.13, duration: 1.4, ease: "power1.inOut" }, T.mcuStart);
- tl.to(signals, { title: 1, duration: T.titleFadeEnd - T.titleStart, ease: "power2.out" }, T.titleStart);
- tl.to(signals, { energy: 0.17, duration: 1.2, ease: "power1.inOut" }, T.titleStart);

Keep the original React / GSAP / ScrollTrigger / WebGL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ac72259451e3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
