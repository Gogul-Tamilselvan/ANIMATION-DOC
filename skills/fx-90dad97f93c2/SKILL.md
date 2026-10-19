---
name: fx-90dad97f93c2
description: "Recreate Duel — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Duel — original sequence

Use the [implementation guide](../../documentation/fx-90dad97f93c2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/duel/Duel.tsx) around lines 1–325; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- Frame pacing curve for the fight (fight-progress → frame-fraction). The flat spots are deliberate holds so dramatic beats "breathe" instead of racing by.
- duration: 0.045,
- ease: "none",
- tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.32, ease: "power2.out" });
- gsap.fromTo(el, { scale: 1.028 }, { scale: 1, duration: 0.5, ease: "power2.out" });
- gsap.to(approachRef.current, { opacity: 0.15, duration: 2.4, ease: "power2.inOut" });
- gsap.to(titleRef.current, { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" });
- gsap.to(titleRef.current, { opacity: 0, duration: 1.4, delay: 5.2, ease: "power2.in" });
- scrub: 1,

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-90dad97f93c2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
