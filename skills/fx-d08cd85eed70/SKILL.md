---
name: fx-d08cd85eed70
description: "Recreate Pointer-origin click ripple controller from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pointer-origin click ripple controller

Use the [implementation guide](../../documentation/fx-d08cd85eed70.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/ripple/ripple.js) around lines 1–56; the excerpt alone may depend on its surrounding state.

Trigger: Click. Target: `[data-anim-ripple]`.

- const radius = diameter / 2
- ripple.style.width = ripple.style.height = `${diameter}px`
- e.pageX - (button.getBoundingClientRect().left + scrollX) - radius
- e.pageY - (button.getBoundingClientRect().top + scrollY) - radius
- ripple.classList.add('--ripple')
- // Get animation duration
- setTimeout(() => {
- // Function to get animation duration
- const aDuration = window.getComputedStyle(ripple).animationDuration

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-d08cd85eed70/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
