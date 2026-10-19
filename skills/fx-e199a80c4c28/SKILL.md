---
name: fx-e199a80c4c28
description: "Recreate Restartable selection bounce feedback from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Restartable selection bounce feedback

Use the [implementation guide](../../documentation/fx-e199a80c4c28.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/js/common/bounce.js) around lines 1–35; the excerpt alone may depend on its surrounding state.

Trigger: Click. Target: `[data-anim-bounce]`.

- // the class and forcing a style recalculation restarts the animation
- element.classList.remove(BOUNCE_CLASS)
- element.classList.add(BOUNCE_CLASS)
- // stack up handlers that later strip the class mid-animation.
- document.addEventListener('animationend', e => {
- ? e.target.classList.remove(BOUNCE_CLASS)

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-e199a80c4c28/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
