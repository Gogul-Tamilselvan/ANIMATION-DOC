---
name: fx-7bc2b304e5b7
description: "Recreate .loupe interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .loupe interaction

Use the [implementation guide](../../documentation/fx-7bc2b304e5b7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 110–112; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.loupe`.

- .loupe { position:absolute;left:0;top:0;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:50%;pointer-events:none;background:#611d26 url(assets/weave.webp) no-repeat;box-shadow:0 0 0 1px rgba(255,255,255,.55),0 25px 70px rgba(0,0,0,.4);opacity:0;scale:.3;transition:opacity .35s,scale .6s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-7bc2b304e5b7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
