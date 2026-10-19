---
name: fx-3a1b92228b04
description: "Recreate Hero Typography · Hero Typography from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero Typography · Hero Typography

Use the [implementation guide](../../documentation/fx-3a1b92228b04.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/hero/HeroTypography.tsx) around lines 21–56; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- initial={{ opacity: 0, y: '0.5em', clipPath: 'inset(0 0 100% 0)' }}
- animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)' }}
- transition={reduced ? { duration: 0 } : { duration: 0.9, delay: cue.eyebrow, ease: ease.paper }}
- <div style={{ transform: 'translateY(var(--year-drop))' }}>
- initial={{ opacity: 0, y: '0.35em' }}
- animate={{ opacity: 1, y: 0 }}
- transition={reduced ? { duration: 0 } : { duration: 0.85, delay: cue.year, ease: ease.paper }}

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-3a1b92228b04/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
