---
name: fx-88720fd4b4cc
description: "Recreate Reusable button — secondary variant from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable button — secondary variant

Use the [implementation guide](../../documentation/fx-88720fd4b4cc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/button.tsx) around lines 1–65; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="button"]`.

- Original variant secondary; preserve its state and direction/material branch.
- Source utility: hover:bg-secondary/80

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-88720fd4b4cc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
