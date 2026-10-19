---
name: fx-29ec73c8983b
description: "Recreate Promo kick and impact camera shake from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Promo kick and impact camera shake

Use the [implementation guide](../../documentation/fx-29ec73c8983b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/promo/src/lib/fx.tsx) around lines 17–102; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. 

- Frame hash drives deterministic x/y/rotation shake with7*kick+26*impact+14*build amplitude; kick/impact zoom adds.012/.05.

Keep the original React / Remotion implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-29ec73c8983b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: A dedicated Remotion Player preview must render this original export; the primary website route contains a different implementation. Exact props and visible frame ranges are in research/alternate-previews.json.; fx.tsx performs top-level @remotion/fonts loading of three missing original font files; restore compatible originals or explicitly mark fallback-font rendering.
