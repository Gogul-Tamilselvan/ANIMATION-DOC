---
name: fx-9284c1e88277
description: "Recreate Typographic connect hover and temporary acknowledgment from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Typographic connect hover and temporary acknowledgment

Use the [implementation guide](../../documentation/fx-9284c1e88277.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/footer/ConnectCTA.tsx) around lines 1–103; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `.connect-cta`.

- Heading shifts5px right, red underline draws and curved arrow turns toward upper right on hover. Without a destination, pressing swaps heading to the configured acknowledgment for2400ms and then restores it.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-9284c1e88277/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
