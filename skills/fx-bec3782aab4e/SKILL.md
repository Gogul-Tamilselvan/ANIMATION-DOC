---
name: fx-bec3782aab4e
description: "Recreate Animated accessible service disclosure from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Animated accessible service disclosure

Use the [implementation guide](../../documentation/fx-bec3782aab4e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/interactions.js) around lines 115–148; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `.service-list details`.

- Summary click prevents default while animating details height via Web Animations API; desired-open state allows reversing rapid clicks; closing hides after finish and clears style.
- state.animation = details.animate([{ height: startHeight + 'px' }, { height: endHeight + 'px' }], { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-bec3782aab4e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
