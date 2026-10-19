---
name: fx-8ee7916f5dcc
description: "Recreate Reusable bubble — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable bubble — synchronized original component

Use the [implementation guide](../../documentation/fx-8ee7916f5dcc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/bubble.tsx) around lines 1–126; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="bubble-group"]`.

- Bubble alignment and visual variants alter message presentation; interactive a/button wrappers transition color and show focus ring.
- Source utility: [button,a]:transition-colors
- Source utility: [button,a]:focus-visible:border-ring
- Source utility: [button,a]:focus-visible:ring-3
- Source utility: [button,a]:focus-visible:ring-ring/50

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-8ee7916f5dcc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
