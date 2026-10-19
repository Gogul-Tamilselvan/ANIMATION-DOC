---
name: fx-58d14b3c3fa8
description: "Recreate scenes · grow Scene from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · grow Scene

Use the [implementation guide](../../documentation/fx-58d14b3c3fa8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 131–151; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const g = ease(segment(p, .12, .62));
- const w = lerp(w0, vw, g), h = lerp(h0, vh, g);
- const cy = lerp(vh * .38, vh / 2, g);
- frameEl.style.clipPath = `inset(${top.toFixed(1)}px ${left.toFixed(1)}px ${(vh - top - h).toFixed(1)}px ${left.toFixed(1)}px)`;
- image.style.transform = `scale(${lerp(1.22, 1, g).toFixed(4)})`;
- before.style.opacity = (1 - fade).toFixed(3);
- before.style.transform = `translate3d(0, ${(-50 * fade).toFixed(1)}px, 0)`;
- over.style.opacity = segment(p, .6, .7).toFixed(3);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-58d14b3c3fa8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
