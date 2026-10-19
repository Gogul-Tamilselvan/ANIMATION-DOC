---
name: fx-96d08f8cad6d
description: "Recreate Footer Section · hover:opacity-70 transition-opacity duration-200 from Portfolio2-main using the preserved source implementation. Use when this exact effect is requested."
---

# Footer Section · hover:opacity-70 transition-opacity duration-200

Use the [implementation guide](../../documentation/fx-96d08f8cad6d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Portfolio2-main/src/sections/FooterSection.tsx) around lines 25–25; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- className="flex items-center gap-2 font-medium uppercase tracking-widest text-xs md:text-sm hover:opacity-70 transition-opacity duration-200"

Keep the original React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-96d08f8cad6d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
