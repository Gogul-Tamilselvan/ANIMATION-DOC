---
name: fx-f925fbc4b417
description: "Recreate .pill interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pill interaction

Use the [implementation guide](../../documentation/fx-f925fbc4b417.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 2–2; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.pill`.

- .pill { border:1px solid #bbb7b0;border-radius:30px;padding:9px 15px;font-size:9px;display:flex;gap:25px;background:#fff;transition:background .3s,color .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f925fbc4b417/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
