---
name: fx-0facc887f68a
description: "Recreate Reusable combobox — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable combobox — synchronized original component

Use the [implementation guide](../../documentation/fx-0facc887f68a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/combobox.tsx) around lines 1–311; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="combobox-value"]`.

- Base UI combobox content fades/zooms on data-open/data-closed over100ms and slides from opposite placement side; chips/input focus states, clear/remove controls and filtered selection compose one interaction.
- Source utility: duration-100
- Source utility: data-[side=bottom]:slide-in-from-top-2
- Source utility: data-[side=left]:slide-in-from-right-2
- Source utility: data-[side=right]:slide-in-from-left-2
- Source utility: data-[side=top]:slide-in-from-bottom-2
- Source utility: data-open:animate-in
- Source utility: data-open:fade-in-0
- Source utility: data-open:zoom-in-95
- Source utility: data-closed:animate-out
- Source utility: data-closed:fade-out-0
- Source utility: data-closed:zoom-out-95
- Source utility: transition-[color,box-shadow]
- Source utility: focus-within:border-ring
- Source utility: focus-within:ring-[3px]
- Source utility: focus-within:ring-ring/50
- Source utility: hover:opacity-100

Keep the original React / Tailwind CSS / react / @base-ui/react / lucide-react implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-0facc887f68a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
