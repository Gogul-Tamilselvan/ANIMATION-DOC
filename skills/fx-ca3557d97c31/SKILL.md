---
name: fx-ca3557d97c31
description: "Recreate Reveal — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reveal — original sequence

Use the [implementation guide](../../documentation/fx-ca3557d97c31.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/site/Reveal.jsx) around lines 1–61; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry / visibility. 

- SectionReveal / ImageReveal — one component, one IntersectionObserver per element, fired once when the element's top reaches ~80% of the viewport. The motion itself lives in styles/site.css, keyed by `kind`:    headline  LEFT → RIGHT        copy   BOTTOM → TOP   secondary RIGHT → LEFT        card   BOTTOM → TOP   image     FADE + SCALE        meta   FADE   mask      uncovered from the left

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-ca3557d97c31/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
