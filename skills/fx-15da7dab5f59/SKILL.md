---
name: fx-15da7dab5f59
description: "Recreate Memory arc idle and pointer lean from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Memory arc idle and pointer lean

Use the [implementation guide](../../documentation/fx-15da7dab5f59.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Connect/Connect.tsx) around lines 66–150; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#connect`.

- Five memory panels float independently; pointer rotates individual panels and their shallow 3D arc, with section text and social cards staggered on entry.
- duration: 0.9,
- ease: EASE.outExpo,
- stagger: 0.09,
- duration: 1.1,
- ease: EASE.outExpo,
- stagger: { each: 0.08, from: "center" },
- duration: 0.8,
- ease: EASE.outExpo,
- stagger: 0.07,
- duration: 3 + (i % 3) * 0.7,
- ease: "sine.inOut",
- rx: gsap.quickTo(p, "rotationX", { duration: 0.9, ease: "power3.out" }),
- add: gsap.quickTo(p, "rotationY", { duration: 0.9, ease: "power3.out" }),

Keep the original React / GSAP / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-15da7dab5f59/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
