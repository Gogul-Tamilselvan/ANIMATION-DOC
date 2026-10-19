---
name: fx-adea733a5a8f
description: "Recreate Reusable input-otp — synchronized original component from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reusable input-otp — synchronized original component

Use the [implementation guide](../../documentation/fx-adea733a5a8f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/components/ui/input-otp.tsx) around lines 1–78; the excerpt alone may depend on its surrounding state.

Trigger: Original controlled/uncontrolled primitive state, pointer, keyboard or value updates. Target: `[data-slot="input-otp"]`.

- OTP slot focus ring follows active index; fake caret uses animate-caret-blink duration1000; filled/invalid states are carried by context.
- Source utility: transition-all
- Source utility: animate-caret-blink
- Source utility: duration-1000

Keep the original React / Tailwind CSS / react / input-otp / lucide-react implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-adea733a5a8f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original UI composition verified (tested props); a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
