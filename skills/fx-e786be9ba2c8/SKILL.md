---
name: fx-e786be9ba2c8
description: "Recreate Hero Footer · Hero Footer from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero Footer · Hero Footer

Use the [implementation guide](../../documentation/fx-e786be9ba2c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/HeroFooter.tsx) around lines 9–38; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- initial={{ opacity: 0 }}
- animate={{ opacity: 1 }}
- transition={{ duration: 1.2, delay: 2.4 }}
- className="label text-[0.58rem] text-[#2b2d31] transition-opacity duration-300 hover:opacity-55 md:text-[0.65rem]"

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-e786be9ba2c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
