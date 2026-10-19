---
name: fx-f5e6e86de4ec
description: "Recreate Connect Card · transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Connect Card · transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]

Use the [implementation guide](../../documentation/fx-f5e6e86de4ec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/ui/ConnectCard.tsx) around lines 124–124; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-[3px]"

Keep the original Framer Motion / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f5e6e86de4ec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
