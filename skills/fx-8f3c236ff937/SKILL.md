---
name: fx-8f3c236ff937
description: "Recreate Finale — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale — original sequence

Use the [implementation guide](../../documentation/fx-8f3c236ff937.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/site/Finale.jsx) around lines 1–234; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- FINALE — the last footage, autoplaying (muted) when you reach it.    ~7s   "Natural Star / NANI" surfaces over the wide shot   ~18s  "in"   ~19s  two thunder strikes — flash, shake   ~19s  the footage sinks into shadow; real fire rises from the bottom         (lib/fire.js), embers fly   ~20s  THE PARADISE burns in, letter by letter, white-hot → settled   ~23s  the credit line; then it holds on the last frame, fire burning.  Everything is keyed to video.currentTime (content/site.js → finale), so the graphics stay locked to the footage. Pauses when scrolled away; restarts if you come back after it has finished.
- const S = { visible: false, ended: false, lastT: 0, flash: 0, shake: 0, bolts: [], embers: [], time: 0, last: performance.now(), vars: {} };

Keep the original React / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-8f3c236ff937/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
