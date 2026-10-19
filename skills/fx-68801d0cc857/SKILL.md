---
name: fx-68801d0cc857
description: "Recreate Reusable tooltip — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable tooltip — synchronized original component

Use the [implementation guide](../../documentation/fx-68801d0cc857.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/tooltip.tsx) around lines 1–58; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="tooltip-provider"]`.

- Radix tooltip fades/zooms95% and slides from opposite placement side; delayed hover/keyboard focus and close animate-out preserve original primitive behavior.
- Source utility: animate-in
- Source utility: fade-in-0
- Source utility: zoom-in-95
- Source utility: data-[side=bottom]:slide-in-from-top-2
- Source utility: data-[side=left]:slide-in-from-right-2
- Source utility: data-[side=right]:slide-in-from-left-2
- Source utility: data-[side=top]:slide-in-from-bottom-2
- Source utility: data-[state=closed]:animate-out
- Source utility: data-[state=closed]:fade-out-0
- Source utility: data-[state=closed]:zoom-out-95

Keep the original React / Tailwind CSS / react / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-68801d0cc857/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
