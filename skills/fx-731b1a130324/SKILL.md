---
name: fx-731b1a130324
description: "Recreate scenes · clouds Scene from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · clouds Scene

Use the [implementation guide](../../documentation/fx-731b1a130324.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 223–242; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const t = ease(segment(p, 0, .92));
- strip.style.transform = `translate3d(0, ${lerp(start, end, t).toFixed(1)}px, 0)`;
- back.style.transform = `translate3d(0, ${((1 - t) * 60).toFixed(1)}px, 0)`;
- aerial.style.transform = `scale(${lerp(1.28, 1.02, segment(p, .4, 1)).toFixed(4)})`;
- strip.style.setProperty('--edge', `${edge}px`);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-731b1a130324/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
