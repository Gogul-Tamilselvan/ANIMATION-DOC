---
name: fx-dbc40dcb71e7
description: "Recreate Projects Section · Project Card from Portfolio2-main using the preserved source implementation. Use when this exact effect is requested."
---

# Projects Section · Project Card

Use the [implementation guide](../../documentation/fx-dbc40dcb71e7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Portfolio2-main/src/sections/ProjectsSection.tsx) around lines 53–157; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
- transformOrigin: 'top center',
- style={{ color: '#D7E2EA', opacity: 0.6 }}
- opacity: 0.6,
- style={{ color: '#D7E2EA', opacity: 0.4 }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-dbc40dcb71e7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
