---
name: fx-ba738b9ae0c5
description: "Recreate Hero entrance, counters and ambient composition from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Hero entrance, counters and ambient composition

Use the [implementation guide](../../documentation/fx-ba738b9ae0c5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Hero/Hero.tsx) around lines 42–170; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#hero`.

- Viewport entrance exposes layered portrait arch, head copy, side labels and synchronized numerical count-ups; idle particles/glows and pointer parallax continue after arrival.
- defaults: { ease: EASE.outExpo, immediateRender: false },
- tl.from(`.${styles.ambient} > *`, { autoAlpha: 0, duration: 1.8, stagger: 0.06, ease: "power1.out" }, 0)
- .from(`.${styles.kicker}`, { y: 22, autoAlpha: 0, duration: 0.7 }, 0.1)
- .from(`.${styles.row}`, { y: 70, autoAlpha: 0, duration: 1.05, stagger: 0.12 }, "-=0.45")
- .from(`.${styles.sub}`, { y: 24, autoAlpha: 0, duration: 0.8 }, "-=0.7")
- .from(`.${styles.ctas} > *`, { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.55")
- { scaleY: 0.85, autoAlpha: 0, transformOrigin: "bottom center", duration: 0.9, ease: "power3.out" },
- { scaleY: 0.9, autoAlpha: 0, transformOrigin: "bottom center", duration: 1.0, ease: "power3.out" },
- .from(`.${styles.portrait}`, { y: 110, autoAlpha: 0, duration: 1.15, ease: "power3.out" }, "-=0.75")
- { y: 40, autoAlpha: 0, duration: 0.85, stagger: 0.09, ease: "back.out(1.3)" },
- .from(`.${styles.scrollCue}`, { y: 16, autoAlpha: 0, duration: 0.7 }, "-=0.6");
- duration: 1.3,
- ease: "power2.out",
- duration: gsap.utils.random(4, 7),
- ease: "sine.inOut",
- duration: 5.5,
- ease: "sine.inOut",
- x: gsap.quickTo(layer, "x", { duration: 1.1, ease: "power3.out" }),
- y: gsap.quickTo(layer, "y", { duration: 1.1, ease: "power3.out" }),
- ? gsap.quickTo(portraitEl, "rotation", { duration: 1.4, ease: "power3.out" })
- scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-ba738b9ae0c5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
