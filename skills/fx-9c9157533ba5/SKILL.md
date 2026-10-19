---
name: fx-9c9157533ba5
description: "Recreate Reusable field — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable field — synchronized original component

Use the [implementation guide](../../documentation/fx-9c9157533ba5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/field.tsx) around lines 1–249; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="field-set"]`.

- Checked field groups change border/background; field error renders conditional validation content. Static layout is separate from this state presentation.

Keep the original React / Tailwind CSS / react / class-variance-authority implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-9c9157533ba5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
