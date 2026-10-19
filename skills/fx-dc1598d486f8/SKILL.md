---
name: fx-dc1598d486f8
description: "Recreate Reusable button — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable button — synchronized original component

Use the [implementation guide](../../documentation/fx-dc1598d486f8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/button.tsx) around lines 1–65; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="button"]`.

- CVA button variants transition hover background/ink and focus/invalid rings; disabled opacity and pointer blocking accompany state.
- Source utility: transition-all
- Source utility: focus-visible:border-ring
- Source utility: focus-visible:ring-[3px]
- Source utility: focus-visible:ring-ring/50
- Source utility: hover:bg-primary/90
- Source utility: hover:bg-destructive/90
- Source utility: focus-visible:ring-destructive/20
- Source utility: dark:focus-visible:ring-destructive/40
- Source utility: hover:bg-accent
- Source utility: hover:text-accent-foreground
- Source utility: dark:hover:bg-input/50
- Source utility: hover:bg-secondary/80
- Source utility: dark:hover:bg-accent/50
- Source utility: hover:underline

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-dc1598d486f8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
