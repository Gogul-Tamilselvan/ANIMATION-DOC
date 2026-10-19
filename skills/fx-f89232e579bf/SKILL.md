---
name: fx-f89232e579bf
description: "Recreate Site Footer — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Site Footer — original sequence

Use the [implementation guide](../../documentation/fx-f89232e579bf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/ui/SiteFooter.tsx) around lines 1–87; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. 

- The closing footer — rises from the bottom after the title reveal, driven by `signals.footer`. Minimal + elegant, in the same dark-green cinematic language. Links are placeholders for now.
- const NAV = ["Overview", "Characters", "Story", "Timeline"];
- const SOCIAL = ["Instagram", "X", "YouTube"];

Keep the original React / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-f89232e579bf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
