---
name: fx-200e40a33bff
description: "Recreate Scroll Indicator · Scroll Indicator from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scroll Indicator · Scroll Indicator

Use the [implementation guide](../../documentation/fx-200e40a33bff.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/ScrollIndicator.tsx) around lines 1–31; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- import { motion, useTransform } from 'framer-motion'
- const opacity = useTransform(progress, [0, 0.14], [1, 0])
- style={{ opacity }}
- initial={{ opacity: 0, y: 12 }}
- animate={{ opacity: 1, y: 0 }}
- transition={{ duration: 1.1, delay: 2.55, ease: [0.16, 0.7, 0.22, 1] }}
- <span className="label text-[0.66rem] whitespace-nowrap text-[#2b2d31] [text-shadow:0_0_10px_#f7f7f5,0_0_4px_#f7f7f5]">

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-200e40a33bff/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
