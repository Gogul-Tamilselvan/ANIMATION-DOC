---
name: fx-49b16653b4cd
description: "Recreate Typographic connect CTA acknowledgment from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Typographic connect CTA acknowledgment

Use the [implementation guide](../../documentation/fx-49b16653b4cd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/footer/ConnectCTA.tsx) around lines 22–81; the excerpt alone may depend on its surrounding state.

Trigger: Hover/click. Target: `.connect-cta`.

- window.setTimeout(() => setAcknowledged(false), 2400)

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-49b16653b4cd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
