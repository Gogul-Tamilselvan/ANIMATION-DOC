---
name: fx-12ed6843fb4f
description: "Recreate Labelled trailing cursor ring and dot from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Labelled trailing cursor ring and dot

Use the [implementation guide](../../documentation/fx-12ed6843fb4f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 144–168; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `.cursor-ring, .cursor-dot`.

- Ring follows .5s, dot .12s; targets replace ring labels via data-cursor, links enlarge ring, down/up pressed class shrinks it; hidden on pointerleave.
- const rx=gsap.quickTo(ring,'x',{duration:.5,ease:'power3'}),ry=gsap.quickTo(ring,'y',{duration:.5,ease:'power3'}),dx=gsap.quickTo(dot,'x',{duration:.12}),dy=gsap.quickTo(dot,'y',{duration:.12});

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-12ed6843fb4f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
