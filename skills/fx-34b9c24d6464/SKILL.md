---
name: fx-34b9c24d6464
description: "Recreate .email lista:hover .icon,.text link:hover .icon state interaction from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# .email list>a:hover .icon,.text link:hover .icon state interaction

Use the [implementation guide](../../documentation/fx-34b9c24d6464.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 131–131; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.email-list>a:hover .icon,.text-link:hover .icon`.

- transform:translate(3px,-3px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-34b9c24d6464/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
