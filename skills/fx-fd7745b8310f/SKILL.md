---
name: fx-fd7745b8310f
description: "Recreate Background Typography · Background Typography from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Background Typography · Background Typography

Use the [implementation guide](../../documentation/fx-fd7745b8310f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/BackgroundTypography.tsx) around lines 22–58; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const y = useTransform(progress, [0, 1], [0, 110])
- const opacity = useTransform(progress, [0, 0.75], [1, 0.2])
- const x = useTransform(pointer.x, (v) => v * -10)
- const py = useTransform(pointer.y, (v) => v * -7)
- style={{ y, opacity, willChange: 'transform, opacity' }}
- initial={{ opacity: 0, y: 44 }}
- animate={{ opacity: 1, y: 0 }}
- transition={{ ...ENTER, delay: 0.34 }}
- {/* the gradient lives on each word rather than the flex parent:
- background-clip:text against block-level children is unreliable

Keep the original Framer Motion / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-fd7745b8310f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
