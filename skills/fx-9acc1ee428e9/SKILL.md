---
name: fx-9acc1ee428e9
description: "Recreate Reusable accordion — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable accordion — synchronized original component

Use the [implementation guide](../../documentation/fx-9acc1ee428e9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/accordion.tsx) around lines 1–67; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="accordion"]`.

- Radix accordion height opening/closing uses animate-accordion-down/up; trigger chevron rotates180deg with200ms transform and hover underline/focus ring.
- Source utility: transition-all
- Source utility: hover:underline
- Source utility: focus-visible:border-ring
- Source utility: focus-visible:ring-[3px]
- Source utility: focus-visible:ring-ring/50
- Source utility: transition-transform
- Source utility: duration-200
- Source utility: data-[state=closed]:animate-accordion-up
- Source utility: data-[state=open]:animate-accordion-down

Keep the original React / Tailwind CSS / react / lucide-react / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-9acc1ee428e9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
