---
name: fx-22c4f025e89c
description: "Recreate main · elem Ready from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · elem Ready

Use the [implementation guide](../../documentation/fx-22c4f025e89c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 1022–1059; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- function elemReady(img) {
    return new Promise(function (res) {
      if (img.complete) return res();
      img.addEventListener('load', res, { once: true });
      img.addEventListener('error', res, { once: true });
    });
  }

  var capped = Promise.race([
    Promise.all([
      (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve(),
      elemReady(imgs[0])   // the browser has already picked the right source for this screen
    ]),
    new Promise(function (res) { setTimeout(res, 3200); })
  ]);

  if (!window.gsap) {
    document.addEventListener('DOMContentLoaded', function () {
      cinema.style.displa

Keep the original GSAP / requestAnimationFrame / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-22c4f025e89c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
