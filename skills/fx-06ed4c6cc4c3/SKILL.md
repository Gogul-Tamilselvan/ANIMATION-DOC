---
name: fx-06ed4c6cc4c3
description: "Recreate Reusable resizable — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable resizable — synchronized original component

Use the [implementation guide](../../documentation/fx-06ed4c6cc4c3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/resizable.tsx) around lines 1–54; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="resizable-panel-group"]`.

- Resizable panels use react-resizable-panels group/panel/handle; handle drag and keyboard resize change dimensions, optional grip appears; no custom authored easing.
- Source utility: focus-visible:ring-1
- Source utility: focus-visible:ring-ring
- Source utility: focus-visible:ring-offset-1
- Source utility: focus-visible:outline-hidden

Keep the original React / Tailwind CSS / lucide-react / react-resizable-panels implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-06ed4c6cc4c3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
