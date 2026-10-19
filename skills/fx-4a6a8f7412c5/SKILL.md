---
name: fx-4a6a8f7412c5
description: "Recreate intro sequence · Intro Sequence from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# intro sequence · Intro Sequence

Use the [implementation guide](../../documentation/fx-4a6a8f7412c5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/intro/intro-sequence.tsx) around lines 23–127; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.set(logo, { autoAlpha: 0, scale: 0.82, filter: "blur(10px)" });
- delay: 0.6, // the black hold — nothing, on purpose
- tl.to(logo, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.1, ease: "power2.out" })
- .to(glow, { autoAlpha: 0.85, scale: 1.08, duration: 0.9, ease: EASE.ambient }, "-=0.55")
- .to(particles, { autoAlpha: 0.75, duration: 0.8, ease: EASE.ambient }, "<")
- .to(logo, { y: -8, duration: 0.85, yoyo: true, repeat: 1, ease: EASE.ambient }, "-=0.25")
- .to(glow, { autoAlpha: 0, duration: 0.7, ease: EASE.ambient }, "-=0.6")
- .to(logo, { autoAlpha: 0, scale: 0.9, filter: "blur(6px)", duration: 0.8, ease: "power2.inOut" }, "-=0.3")
- .to(particles, { autoAlpha: 0, duration: 0.5, ease: EASE.ambient }, "<")
- .to({}, { duration: 0.5 }) // hold the black before the reveal
- .to(root, { autoAlpha: 0, duration: 0.9, ease: EASE.inOut });
- className="pointer-events-none absolute size-[min(72vw,440px)] rounded-full bg-[radial-gradient(circle,rgba(79,195,255,0.38),transparent_65%)] blur-2xl"
- {/* Screen blend on the WRAPPER (not the img): GSAP animates filter on
- this element, which isolates any blending set on descendants — the
- wrapper's own blend still composites against the page, dissolving
- <div data-intro="logo" className="relative mix-blend-screen">

Keep the original GSAP / Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-4a6a8f7412c5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
