---
name: fx-780870b4f43b
description: "Recreate Curtain cover, pinned progress and horizontal travel from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Curtain cover, pinned progress and horizontal travel

Use the [implementation guide](../../documentation/fx-780870b4f43b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/sections.js) around lines 54–182; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-progress], [data-curtain]`.

- Curtain rises over pinned hero; target --cover smoothstep recedes, is-settled gates choreography. Pins write --p, eased --pn, data-at/until milestones and measured horizontal overflow translate; mobile restores native swipe.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-780870b4f43b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
