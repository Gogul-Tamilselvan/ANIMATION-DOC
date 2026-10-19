---
name: fx-e5e49b44ee0b
description: "Recreate Reusable switch — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable switch — synchronized original component

Use the [implementation guide](../../documentation/fx-e5e49b44ee0b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/switch.tsx) around lines 1–36; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="switch"]`.

- Radix switch checked background changes while thumb translates0 to calc(100%-2px) using transition-transform. Default/small dimensions produce different thumb travel distances.
- Source utility: transition-all
- Source utility: focus-visible:border-ring
- Source utility: focus-visible:ring-[3px]
- Source utility: focus-visible:ring-ring/50
- Source utility: transition-transform

Keep the original React / Tailwind CSS / react / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-e5e49b44ee0b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
