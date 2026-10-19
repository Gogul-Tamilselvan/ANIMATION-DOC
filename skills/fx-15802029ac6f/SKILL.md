---
name: fx-15802029ac6f
description: "Recreate Opening Remotion promo scene from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Opening Remotion promo scene

Use the [implementation guide](../../documentation/fx-15802029ac6f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/promo/src/scenes/Opening.tsx) around lines 1–61; the excerpt alone may depend on its surrounding state.

Trigger: Remotion frame clock. 

- Frame-driven opening scene uses authored Remotion timing, interpolation, drape rendering and design layers; preserve frame-based transitions.

Keep the original React / Remotion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-15802029ac6f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: The original promo/public directory is intentionally absent (promo/README.md): product photographs, Editorial/Interface font files, noise.png and soundtrack.wav are not committed. The website dist/assets directory is absent too.; Primary website route does not render this Remotion scene. A dedicated @remotion/player route with900-frame composition or correct SceneStart context is required; exact source exports/ranges are mapped in research/alternate-previews.json.
