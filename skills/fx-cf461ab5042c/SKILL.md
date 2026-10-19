---
name: fx-cf461ab5042c
description: "Recreate Reusable item — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable item — synchronized original component

Use the [implementation guide](../../documentation/fx-cf461ab5042c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/item.tsx) around lines 1–194; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="item-group"]`.

- Interactive item color transition100ms and focus ring, link hover accent; CVA variants distinguish fill/border presentation.
- Source utility: transition-colors
- Source utility: duration-100
- Source utility: focus-visible:border-ring
- Source utility: focus-visible:ring-[3px]
- Source utility: focus-visible:ring-ring/50
- Source utility: [a]:transition-colors
- Source utility: [a]:hover:bg-accent/50

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-cf461ab5042c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
