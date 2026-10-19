---
name: fx-f5cfc43d8750
description: "Recreate Header · backdrop-blur-sm from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Header · backdrop-blur-sm

Use the [implementation guide](../../documentation/fx-f5cfc43d8750.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/Header.tsx) around lines 79–79; the excerpt alone may depend on its surrounding state.

Trigger: Click / pointer input. 

- className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(43,45,49,0.14)] bg-white/60 text-[#2b2d31] backdrop-blur-sm min-[1000px]:hidden"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-f5cfc43d8750/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
