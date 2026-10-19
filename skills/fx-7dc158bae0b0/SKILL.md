---
name: fx-7dc158bae0b0
description: "Recreate Camera Rig — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Camera Rig — original sequence

Use the [implementation guide](../../documentation/fx-7dc158bae0b0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/CameraRig.tsx) around lines 1–58; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Cinematic camera. Stays anchored ~6u back and sells motion through:  - pointer parallax (the scene leans with the cursor)  - additive shake driven by lightning strikes / the detonation  - a subtle forward dolly for the portal dive + scroll push The camera never physically flies through geometry — the portal rushes the lens instead — which keeps the fullscreen video planes perfectly framed.

Keep the original React / React Three Fiber / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-7dc158bae0b0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
