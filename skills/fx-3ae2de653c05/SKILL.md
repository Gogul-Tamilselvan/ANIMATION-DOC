---
name: fx-3ae2de653c05
description: "Recreate main · sticky header from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · sticky header

Use the [implementation guide](../../documentation/fx-3ae2de653c05.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 971–985; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- /* ---------- sticky header ---------- */
  (function () {
    var ticking = false;
    function apply() {
      ticking = false;
      header.classList.toggle('is-solid', window.scrollY > 46);
    }
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    }, { passive: true });
    apply();
  })();

Keep the original GSAP / requestAnimationFrame / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-3ae2de653c05/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
