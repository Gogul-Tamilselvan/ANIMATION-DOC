---
name: fx-f9735120b956
description: "Recreate Reusable attachment — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable attachment — synchronized original component

Use the [implementation guide](../../documentation/fx-f9735120b956.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/attachment.tsx) around lines 1–205; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="attachment"]`.

- Attachment state changes idle/error/done/processing/uploading. Uploading/processing names shimmer; preview opacity goes60% to100% on done/idle, hover colors and focus-within ring respond to activation.
- Source utility: transition-colors
- Source utility: focus-within:ring-1
- Source utility: focus-within:ring-ring/50
- Source utility: has-[>a,>button]:hover:bg-muted/50

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-f9735120b956/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
