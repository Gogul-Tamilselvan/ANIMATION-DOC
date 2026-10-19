---
name: fx-ce43554095bc
description: "Recreate Reusable toggle — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable toggle — synchronized original component

Use the [implementation guide](../../documentation/fx-ce43554095bc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/toggle.tsx) around lines 1–48; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="toggle"]`.

- Radix pressed on/off changes accent background/ink while color/box-shadow transition; outline variant changes hover surface and invalid/focus rings.
- Source utility: transition-[color,box-shadow]
- Source utility: hover:bg-muted
- Source utility: hover:text-muted-foreground
- Source utility: focus-visible:border-ring
- Source utility: focus-visible:ring-[3px]
- Source utility: focus-visible:ring-ring/50
- Source utility: hover:bg-accent
- Source utility: hover:text-accent-foreground

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-ce43554095bc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
