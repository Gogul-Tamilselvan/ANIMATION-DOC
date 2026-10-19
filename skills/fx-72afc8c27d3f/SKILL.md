---
name: fx-72afc8c27d3f
description: "Recreate Site Footer · Site Footer from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Site Footer · Site Footer

Use the [implementation guide](../../documentation/fx-72afc8c27d3f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/footer/SiteFooter.tsx) around lines 39–139; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- show: { transition: { delayChildren: reduced ? 0 : 0.06 } },
- hidden: { opacity: 0, y: 22 },
- opacity: 1,
- transition: reduced ? { duration: 0 } : { duration: 0.95, delay: i * 0.14, ease: ease.paper },
- {/* Behind everything, drifting. Same phase-stable CSS animation as the
- <div className="marquee-track" style={{ ['--marquee-duration' as string]: DRIFT }}>
- {Array.from({ length: COPIES }, (_, i) => (

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-72afc8c27d3f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
