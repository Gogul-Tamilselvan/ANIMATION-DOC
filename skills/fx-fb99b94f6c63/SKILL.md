---
name: fx-fb99b94f6c63
description: "Recreate .card-plus interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .card-plus interaction

Use the [implementation guide](../../documentation/fx-fb99b94f6c63.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/globals.css) around lines 564–579; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.card-plus`.

- .card-plus { position: absolute;
  right: 17px;
  top: 62px;
  border: 1px solid #fff7;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: rotate(-45deg);
  transition: 0.35s;
  z-index: 3; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-fb99b94f6c63/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
