---
name: fx-d44e37135ba2
description: "Recreate .toast interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .toast interaction

Use the [implementation guide](../../documentation/fx-d44e37135ba2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 1416–1438; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.toast`.

- .toast { position: fixed;
  bottom: 25px;
  left: 50%;
  z-index: 150;
  transform: translate(-50%, 30px);
  opacity: 0;
  pointer-events: none;
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 16px 25px;
  border-radius: 40px;
  background: var(--ink);
  color: var(--cream);
  font-size: 14px;
  transition:
    opacity 0.35s,
    transform 0.35s;
  max-width: 90vw;
  box-shadow: 0 5px 30px #422c2033; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d44e37135ba2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
