---
name: fx-6fc0e8827b4e
description: "Recreate Review carousel tilted fade swap from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Review carousel tilted fade swap

Use the [implementation guide](../../documentation/fx-6fc0e8827b4e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/app.js) around lines 154–172; the excerpt alone may depend on its surrounding state.

Trigger: Review selection. Target: `.review-card`.

- Review card fades from.2 and y12px rotate1deg into settled card over450ms cubic-bezier(.22,1,.36,1).

Keep the original JavaScript / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-6fc0e8827b4e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
