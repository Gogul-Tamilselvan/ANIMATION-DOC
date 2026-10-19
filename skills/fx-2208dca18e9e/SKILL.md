---
name: fx-2208dca18e9e
description: "Recreate Finale — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale — original sequence

Use the [implementation guide](../../documentation/fx-2208dca18e9e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/finale/Finale.tsx) around lines 1–389; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry / visibility. 

- Finale — Phase 4, the climax (revised). Storm gathers → final title → last battle (trimmed so the source's edit artifacts never show) → the final frame FREEZES → the battlefield fades into darkness → a full-viewport STORM CLIMAX with an intentional lightning cadence + camera vibration → sudden silence and a gathering blue glow → the uploaded title-card video reveals as the true end.
- const B = FINALE_BEATS;
- tl.to(el, { x: rand(-amp, amp), y: rand(-amp, amp), rotation: rand(-amp, amp) * 0.04, duration: 0.05, ease: "none" });
- tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.32, ease: "power2.out" });
- if (recoil) gsap.fromTo(el, { scale: 1.03 }, { scale: 1, duration: 0.55, ease: "power2.out" });
- gsap.fromTo(el, { opacity: 0.55, scale: 0.25 }, { opacity: 0, scale: 2.6, duration: 0.75, ease: "power2.out" });
- gsap.fromTo(el, { opacity: 0, xPercent: -60 }, { opacity: 0.8, xPercent: 60, duration: 0.5, ease: "sine.inOut", onComplete: () => gsap.to(el, { opacity: 0, duration: 0.4 }) });
- scrub: 1,

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-2208dca18e9e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
