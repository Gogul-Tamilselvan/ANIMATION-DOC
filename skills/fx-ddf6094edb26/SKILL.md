---
name: fx-ddf6094edb26
description: "Recreate experience · seek from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# experience · seek

Use the [implementation guide](../../documentation/fx-ddf6094edb26.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.js) around lines 71–96; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function seek(index) {
    const target = (index + chapters.length) % chapters.length;
    video.currentTime = target * CHAPTER;
    show(target); tick();
  }
  video.addEventListener('play', () => { syncToggle(); if (!frame) frame = requestAnimationFrame(tick); });
  video.addEventListener('pause', syncToggle);
  video.addEventListener('seeked', tick);
  $('#room-prev').addEventListener('click', () => seek(current - 1));
  $('#room-next').addEventListener('click', () => seek(current + 1));
  toggle.addEventListener('click', () => {
    userPaused = !video.paused;
    if (userPaused) video.pause(); else { started = true; play(); }
  });
  new

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ddf6094edb26/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
