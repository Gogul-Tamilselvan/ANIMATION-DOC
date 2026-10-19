---
name: fx-e50592cbd620
description: "Recreate Mobile reveal timing and line-stagger override from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# Mobile reveal timing and line-stagger override

Use the [implementation guide](../../documentation/fx-e50592cbd620.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.css) around lines 151–152; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry on responsive layout. 

- .reveals-on [data-reveal]{transition-duration:.6s,.7s,.7s,.6s,.8s,.4s;transition-delay:calc(var(--i,0) * 50ms)}
- [data-lines] .ln-i{transition-duration:.8s;transition-delay:calc(var(--l) * 60ms)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-e50592cbd620/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
