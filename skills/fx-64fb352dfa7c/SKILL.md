---
name: fx-64fb352dfa7c
description: "Recreate experience · update from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · update

Use the [implementation guide](../../documentation/fx-64fb352dfa7c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 264–288; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- bar.style.transform = `scaleX(${progress.toFixed(4)})`;
- ring.style.strokeDashoffset = (1 - progress).toFixed(4);
- toTop.addEventListener('click', () => (smooth ? smooth.to(0) : scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' })));

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-64fb352dfa7c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
