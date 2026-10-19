---
name: fx-4edfce06340d
description: "Recreate Reusable toggle-group — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable toggle-group — synchronized original component

Use the [implementation guide](../../documentation/fx-4edfce06340d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/toggle-group.tsx) around lines 1–84; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="toggle-group"]`.

- Radix grouped toggles coordinate single/multiple selection and apply shared Toggle variants; keyboard focus and pressed-state changes use original children.
- Source utility: focus:z-10
- Source utility: focus-visible:z-10

Keep the original React / Tailwind CSS / react / class-variance-authority / radix-ui implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-4edfce06340d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
