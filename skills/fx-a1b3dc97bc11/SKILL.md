---
name: fx-a1b3dc97bc11
description: "Recreate Screen Section · Surface from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Screen Section · Surface

Use the [implementation guide](../../documentation/fx-a1b3dc97bc11.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ScreenSection.tsx) around lines 201–321; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function Surface({
  section,
  registerCanvas,
  stripIndex,
  count,
  width,
  typeScale,
}: {
  section: ScreenSectionConfig
  registerCanvas: RegisterCanvas
  stripIndex: number
  count: number
  width: number
  /** phones read the same surface from much further away, proportionally —
      the copy scales up while every position stays put */
  typeScale: number
}) {
  const videoLeft = section.videoSide === 'left'
  const copyX = COPY_X[videoLeft ? 'right' : 'left']
  const ts = typeScale
  const fs = (cqw: number, vh: number) => `min(${cqw * ts}cqw, ${vh * ts}vh)`

  /* zone and strip windows in surface px → this strip's slice of the z

Keep the original Framer Motion / Canvas 2D / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-a1b3dc97bc11/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
