---
name: fx-bcc94085033e
description: "Recreate Sticker Cutout — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Sticker Cutout — original sequence

Use the [implementation guide](../../documentation/fx-bcc94085033e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/ui/StickerCutout.tsx) around lines 1–80; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- The red die-cut edge from the reference.  Built on feMorphology rather than a stack of drop-shadows, for two reasons. It is a true dilation, so the outline is even all the way round a concave silhouette instead of thinning out in the notches. And its dilation is square-kernelled, which leaves exactly the slightly faceted, cut-with- scissors edge the reference has — the flaw is the feature.  Because it reads SourceAlpha, it works on whatever is inside it: the silhouette placeholder today, a transparent PNG of the real photograph tomorrow. Nothing here needs to change on hand-off.  The radius is re-derived from the element's width on resize so the edge stays proportional instead of turning into a hairline on a large screen.

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-bcc94085033e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
