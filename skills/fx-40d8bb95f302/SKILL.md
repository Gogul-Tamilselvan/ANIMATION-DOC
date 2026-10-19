---
name: fx-40d8bb95f302
description: "Recreate :is(.gjn cta, .gjr cta, .gje cta, .gjbn cta, .gjbr cta, .gjmc cta, .gjo a cta, .gjm cta, .gjrs cta):hover .gj cta wa icon, :is(.gjn cta, .gjr cta, .gje cta, .gjbn cta, .gjbr cta, .gjmc cta, .gjo a cta, .gjm cta, .gjrs cta):focus visible .gj cta wa icon state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# :is(.gjn cta, .gjr cta, .gje cta, .gjbn cta, .gjbr cta, .gjmc cta, .gjo a cta, .gjm cta, .gjrs cta):hover .gj cta wa icon, :is(.gjn cta, .gjr cta, .gje cta, .gjbn cta, .gjbr cta, .gjmc cta, .gjo a cta, .gjm cta, .gjrs cta):focus visible .gj cta wa icon state interaction

Use the [implementation guide](../../documentation/fx-40d8bb95f302.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/app.css) around lines 615–618; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `:is(.gjn__cta, .gjr__cta, .gje__cta, .gjbn__cta, .gjbr__cta, .gjmc-cta, .gjo__a-cta, .gjm__cta, .gjrs__cta):hover .gj-cta-wa-icon,
:is(.gjn__cta, .gjr__cta, .gje__cta, .gjbn__cta, .gjbr__cta, .gjmc-cta, .gjo__a-cta, .gjm__cta, .gjrs__cta):focus-visible .gj-cta-wa-icon`.

- transform: scale(1.18) rotate(-6deg)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-40d8bb95f302/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
