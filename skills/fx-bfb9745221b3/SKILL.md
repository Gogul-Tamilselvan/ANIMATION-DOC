---
name: fx-bfb9745221b3
description: "Recreate Skills Grid · Skills Grid from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Skills Grid · Skills Grid

Use the [implementation guide](../../documentation/fx-bfb9745221b3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/intro/SkillsGrid.tsx) around lines 23–80; the excerpt alone may depend on its surrounding state.

Trigger: Viewport intersection. 

- hidden: { opacity: 0, y: 14 },
- opacity: 1,
- transition: reduced
- ? { duration: 0 }
- : { duration: 0.6, delay: 0.42 + i * 0.055, ease: ease.paper },
- <span className="block aspect-square transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[2px] hover:scale-[1.03]">
- style={skill.scale === 1 ? undefined : { transform: `scale(${skill.scale})` }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-bfb9745221b3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
