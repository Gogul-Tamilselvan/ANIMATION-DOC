---
name: fx-3128ace8e82c
description: "Recreate Effects — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Effects — original sequence

Use the [implementation guide](../../documentation/fx-3128ace8e82c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/webgl/Effects.tsx) around lines 1–62; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Cinematic grade. Bloom melts the additive energy into glow; chromatic aberration punches on every strike, the portal dive and the shatter; a soft vignette + film grain seal the filmic look. Because the videos live *inside* the scene, they receive the exact same grade — one continuous image.

Keep the original React / React Three Fiber / Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-3128ace8e82c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
