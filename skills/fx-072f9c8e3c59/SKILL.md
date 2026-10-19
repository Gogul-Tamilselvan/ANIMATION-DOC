---
name: fx-072f9c8e3c59
description: "Recreate Doom Model — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Doom Model — original sequence

Use the [implementation guide](../../documentation/fx-072f9c8e3c59.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/showcase/DoomModel.tsx) around lines 1–227; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- PLACEHOLDER Doctor Doom — a stylized hooded, caped, armored figure built from primitives (lathe robe, collar/hood, masked head with glowing eyes, pauldrons, chest emblem, swaying cape, energy base). Rim-lit and metallic for a premium, cinematic read. Idle: breathing, cape sway, a slight turn toward the cursor, pulsing green accents. It rises from the bottom as Section 2 enters. The user will swap this for the final model later.

Keep the original React / React Three Fiber / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-072f9c8e3c59/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
