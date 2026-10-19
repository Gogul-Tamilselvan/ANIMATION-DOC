---
name: fx-86986a0ed4e1
description: "Recreate Promo deterministic animated grain from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Promo deterministic animated grain

Use the [implementation guide](../../documentation/fx-86986a0ed4e1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/promo/src/lib/fx.tsx) around lines 39–124; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. 

- Noise image background position changes by frame hash across512px at.09 opacity overlay blend.

Keep the original React / Remotion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-86986a0ed4e1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: A dedicated Remotion Player preview must render this original export; the primary website route contains a different implementation. Exact props and visible frame ranges are in research/alternate-previews.json.; fx.tsx performs top-level @remotion/fonts loading of three missing original font files; restore compatible originals or explicitly mark fallback-font rendering.; Exact original noise.png is missing. Grain visual fidelity cannot be verified without the source texture.
