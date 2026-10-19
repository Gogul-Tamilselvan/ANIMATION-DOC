---
name: fx-d6d849189f02
description: "Recreate explore · note from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# explore · note

Use the [implementation guide](../../documentation/fx-d6d849189f02.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/explore.html) around lines 264–286; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. Target: `[data-badge=`.

- if (window.gsap) gsap.fromTo(n, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .45, ease: 'luxOut' });
- gsap.fromTo('.xp-card', { y: 30, opacity: 0 },
- { y: 0, opacity: 1, duration: .8, ease: 'luxOut', stagger: .045, delay: .3 });

Keep the original GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-d6d849189f02/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
