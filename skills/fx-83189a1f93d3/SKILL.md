---
name: fx-83189a1f93d3
description: "Recreate scenes · render from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# scenes · render

Use the [implementation guide](../../documentation/fx-83189a1f93d3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/scenes.js) around lines 75–88; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function render() {
  frame = 0;
  const y = scrollY;
  for (const scene of scenes) {
    const p = clamp((y - scene.start) / scene.range);
    if (p !== scene.p) { scene.p = p; scene.update(p); }
  }
  updateHeader(y);
}
const requestRender = () => { if (!frame) frame = requestAnimationFrame(render); };

/* The header turns light over photographs and dark over cream. */
let headerZones = [];
const header = $('#site-header'), rail = $('.hs-rail b'), ring = $('.hs-emblem-ring');

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-83189a1f93d3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
