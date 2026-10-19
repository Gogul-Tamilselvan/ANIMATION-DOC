---
name: fx-4de283612c69
description: "Recreate Reusable dialog — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable dialog — synchronized original component

Use the [implementation guide](../../documentation/fx-4de283612c69.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/dialog.tsx) around lines 1–159; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="dialog"]`.

- Radix modal overlay fades; centered content fades/zooms95% over200ms, close button hover opacity70→100%; portal, focus trapping and Escape dismissal come from primitive.
- Source utility: data-[state=closed]:animate-out
- Source utility: data-[state=closed]:fade-out-0
- Source utility: data-[state=open]:animate-in
- Source utility: data-[state=open]:fade-in-0
- Source utility: duration-200
- Source utility: data-[state=closed]:zoom-out-95
- Source utility: data-[state=open]:zoom-in-95
- Source utility: transition-opacity
- Source utility: hover:opacity-100
- Source utility: focus:ring-2
- Source utility: focus:ring-ring
- Source utility: focus:ring-offset-2
- Source utility: focus:outline-hidden

Keep the original React / Tailwind CSS / react / lucide-react / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-4de283612c69/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
