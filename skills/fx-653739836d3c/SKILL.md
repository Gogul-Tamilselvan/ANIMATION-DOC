---
name: fx-653739836d3c
description: "Recreate Arc-length elliptical Archimedean orbit from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Arc-length elliptical Archimedean orbit

Use the [implementation guide](../../documentation/fx-653739836d3c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Stack/DesignStack.tsx) around lines 93–256; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#stack`.

- DOM cards follow an arc-length reparameterized elliptical spiral at .021 path fractions/s. Tangent-derived bank is capped at 11 degrees; ends fade; hover eases the orbit speed down.
- const N = cards.length;

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-653739836d3c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
