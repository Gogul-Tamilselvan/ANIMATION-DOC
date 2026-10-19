---
name: fx-aa222d1a59d5
description: "Recreate main — original sequence from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# main — original sequence

Use the [implementation guide](../../documentation/fx-aa222d1a59d5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/main.js) around lines 1–452; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#vidA, #vidB, #portrait, #stage, #ignition, #rig, #grain, #ride, #cue, .chapter, #bike, #becoming`.

- SPIRIT OF VENGEANCE — orchestration. Darkness → embers → hellfire → burn-through → the Rider. ═══════════════════════════════════════════════════════════════
- const LOOP_FADE = 0.9;
- if (window.gsap) gsap.to("#cue", { opacity: 1, duration: 1.4, delay: 0.6 });
- const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
- tl.to(params, { embers: 0.8, duration: 1.1 }, 0.9);
- tl.to(params, { intensity: 1, duration: 1.4, ease: "power2.in" }, 1.6);
- tl.to(params, { spread: 1, duration: 2.5, ease: "power3.inOut" }, 1.6);
- tl.to(params, { embers: 0, duration: 1.0 }, 2.4);
- tl.to(stage, { glow: 1, duration: 2.6, ease: "sine.out" }, 3.6);
- tl.to(params, { burn: 1.3, duration: 2.0, ease: "power2.in" }, 4.0);
- tl.to(params, { intensity: 0.35, duration: 1.6, ease: "sine.inOut" }, 4.4);
- tl.to(".eyebrow", { opacity: 1, duration: 1.4 }, 4.8);
- { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, stagger: 0.18, ease: "power3.out" },
- tl.to(".rule", { width: "5.5rem", duration: 1.2, ease: "power2.out" }, 5.7);
- tl.to(".sub", { opacity: 1, duration: 1.6 }, 5.9);
- tl.to("#site-head", { opacity: 1, duration: 1.4, onStart: () => $("#site-head").classList.add("live") }, 6.0);
- tl.to(".meta", { opacity: 1, duration: 1.4 }, 6.2);
- tl.to("#hint", { opacity: 1, duration: 1.6 }, 7.2);
- gsap.to(skip, { opacity: 1, duration: 0.8, delay: 1.6 });
- if (window.gsap) gsap.to(stage, { glow: 1, duration: 2.5, delay: 0.4 });

Keep the original GSAP / Three.js / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-aa222d1a59d5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
