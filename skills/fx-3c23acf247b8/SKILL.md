---
name: fx-3c23acf247b8
description: "Recreate hero · ready from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# hero · ready

Use the [implementation guide](../../documentation/fx-3c23acf247b8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/hero.js) around lines 232–258; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- function ready() {
    var srcs = qa('img').map(function (i) { return i.currentSrc || i.src; });
    var jobs = srcs.map(function (s) {
      return new Promise(function (res) {
        var im = new Image();
        im.onload = im.onerror = res;
        im.src = s;
        if (im.decode) { im.decode().then(res).catch(res); }
      });
    });
    if (document.fonts && document.fonts.ready) jobs.push(document.fonts.ready);

    /* never stall the show: 3s ceiling, then start regardless */
    return Promise.race([
      Promise.all(jobs),
      new Promise(function (res) { setTimeout(res, 3000); })
    ]);
  }

  markUnderline();
  ready().the

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-3c23acf247b8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
