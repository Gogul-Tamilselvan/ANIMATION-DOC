---
name: fx-81a6f0fc9997
description: "Recreate experience · run Intro from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · run Intro

Use the [implementation guide](../../documentation/fx-81a6f0fc9997.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 97–145; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- intro.style.setProperty('--arch-unit', `${unit}px`);
- intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fast ? 420 : 300, fill: 'forwards' }).finished.then(() => intro.remove());
- await door.animate([{ transform: 'scale(1)' }, { transform: `scale(${cover.toFixed(2)})` }], { duration: 1200, easing: 'cubic-bezier(.66,0,.22,1)', fill: 'forwards' }).finished.catch(() => {});
- /* Cards and collection furniture arrive in a staggered cascade. */

Keep the original Web Animations API / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-81a6f0fc9997/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
