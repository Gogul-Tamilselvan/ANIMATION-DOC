---
name: fx-6154d969437f
description: "Recreate Prophecy — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Prophecy — original sequence

Use the [implementation guide](../../documentation/fx-6154d969437f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/prophecy/Prophecy.tsx) around lines 1–192; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Prophecy — Phase 3. A pure-typography chapter: four monumental titles, each owning the whole screen in turn, revealed by scroll with a DISTINCT handcrafted animation (emerge from dark / lightning / dust + energy / thunder + smoke). No video — only type, light, atmosphere and motion.  Each title has a paused GSAP timeline scrubbed across its scroll window (with black gaps between windows so two are never on screen together). Discrete flourishes (lightning, thunder, shake, whoosh) fire when the scrub crosses their beats.
- tl.to(vlight, { autoAlpha: 0.85, scale: 1.1, ease: "power2.out", duration: 0.25 }, 0);
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", yPercent: 0, scale: 1, ease: "power2.out", duration: 0.4, stagger: { amount: 0.32 } }, 0.05);
- tl.to(text, { scale: 1.06, ease: "none", duration: 0.62 }, 0.05);
- tl.to(vlight, { autoAlpha: 0.3, duration: 0.3 }, 0.4);
- tl.to(chars, { autoAlpha: 0, filter: "blur(14px)", yPercent: -28, ease: "power2.in", duration: 0.28, stagger: { amount: 0.12 } }, 0.72);
- tl.to(vlight, { autoAlpha: 0, duration: 0.2 }, 0.76);
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, ease: "power1.out", duration: 0.14, stagger: { amount: 0.07 } }, 0.05);
- tl.to(fog, { autoAlpha: 0.85, xPercent: 12, ease: "power1.out", duration: 0.5 }, 0.06);
- tl.to(text, { scale: 1.03, ease: "none", duration: 0.6 }, 0.06);
- tl.to(chars, { autoAlpha: 0, filter: "blur(10px)", yPercent: -16, ease: "power2.in", duration: 0.24, stagger: { amount: 0.1 } }, 0.72);
- tl.to(fog, { autoAlpha: 0, duration: 0.22 }, 0.76);
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.42, stagger: { amount: 0.36, from: "random" } }, 0.05);
- tl.fromTo(flare, { xPercent: -120, autoAlpha: 0 }, { xPercent: 120, autoAlpha: 0.85, ease: "sine.inOut", duration: 0.4, yoyo: true, repeat: 1 }, 0.22);
- tl.to(sweep, { autoAlpha: 1, duration: 0.2 }, 0.4);
- tl.to(chars, { autoAlpha: 0, filter: "blur(12px)", scale: 1.08, ease: "power2.in", duration: 0.26, stagger: { amount: 0.14, from: "random" } }, 0.72);
- tl.to([flare, sweep], { autoAlpha: 0, duration: 0.2 }, 0.76);
- tl.to(smoke, { autoAlpha: 0.9, scale: 1.3, ease: "power1.out", duration: 0.4 }, 0.02);
- tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, ease: "power2.out", duration: 0.45, stagger: { amount: 0.22 } }, 0.14);
- tl.to(text, { scale: 1.05, ease: "none", duration: 0.7 }, 0.14);
- tl.to(smoke, { autoAlpha: 0.3, scale: 1.55, ease: "none", duration: 0.45 }, 0.42);
- tl.to(chars, { autoAlpha: 0, filter: "blur(16px)", ease: "power2.in", duration: 0.2 }, 0.9);
- tl.to(smoke, { autoAlpha: 0, duration: 0.18 }, 0.92);
- tl.to(el, { x: rand(-amp, amp), y: rand(-amp, amp), rotation: rand(-amp, amp) * 0.04, duration: 0.05, ease: "none" });
- tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.35, ease: "power2.out" });
- const T = PROPHECY_TITLES;
- scrub: 1,

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-6154d969437f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
