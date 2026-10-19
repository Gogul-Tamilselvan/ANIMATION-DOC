---
name: fx-6e02ef4d23d9
description: "Recreate input otp · animate-caret-blink duration-1000 from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# input otp · animate-caret-blink duration-1000

Use the [implementation guide](../../documentation/fx-6e02ef4d23d9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/components/ui/input-otp.tsx) around lines 62–62; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- className="h-4 w-px animate-caret-blink bg-foreground duration-1000"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-6e02ef4d23d9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
