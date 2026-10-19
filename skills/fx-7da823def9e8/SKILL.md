---
name: fx-7da823def9e8
description: "Recreate Sliding language switch thumb from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Sliding language switch thumb

Use the [implementation guide](../../documentation/fx-7da823def9e8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/layout/LanguageToggle.tsx) around lines 1–34; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.thumb`.

- Language state translates the toggle thumb 0 to100%; CSS eases .42s expo while labels change active ink.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-7da823def9e8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
