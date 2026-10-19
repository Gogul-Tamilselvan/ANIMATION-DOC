---
name: fx-e7a51559106d
description: "Recreate #mobileMenu interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# #mobileMenu interaction

Use the [implementation guide](../../documentation/fx-e7a51559106d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 688–707; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `#mobileMenu`.

- #mobileMenu { position: fixed;
  inset: 0;
  z-index: 60;
  background: linear-gradient(168deg, #F2E8D8 0%, #EBDCC7 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1),
              visibility 0s linear 0.4s;
  padding: calc(env(safe-area-inset-top, 0px) + 4vh) 8% calc(env(safe-area-inset-bottom, 0px) + 5vh); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-e7a51559106d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
