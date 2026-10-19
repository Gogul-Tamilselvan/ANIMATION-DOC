---
name: fx-86507db15c32
description: "Recreate Coconut product dialog backdrop fade from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Coconut product dialog backdrop fade

Use the [implementation guide](../../documentation/fx-86507db15c32.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/components/ui/dialog.tsx) around lines 34–119; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `[data-slot=dialog-overlay]`.

- Actually imported Radix dialog overlay fades black50% backdrop in/out by state classes.

Keep the original React / Radix UI / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-86507db15c32/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
