---
name: fx-c7e8e825a7ed
description: "Recreate Central Portrait · Central Portrait from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Central Portrait · Central Portrait

Use the [implementation guide](../../documentation/fx-c7e8e825a7ed.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/components/CentralPortrait.tsx) around lines 17–143; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- const scrollY = useTransform(progress, [0, 1], [0, -70])
- const x = useTransform(pointer.x, (v) => v * -18)
- const y = useTransform(pointer.y, (v) => v * -10)
- 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 2.5%, #000 7%, #000 82%, rgba(0,0,0,0.5) 93%, transparent 100%)'
- style={{ y: scrollY, willChange: 'transform' }}
- initial={{ opacity: 0, y: 34, scale: 0.98 }}
- animate={{ opacity: 1, y: 0, scale: 1 }}
- transition={{ duration: 1.5, delay: 0.72, ease: [0.16, 0.7, 0.22, 1] }}
- style={{ maskImage: feather, WebkitMaskImage: feather }}
- feather reaches full opacity, so the frame's own background
- dissolves above her head and nothing clips her hairline. */}
- <g transform="translate(190,0) scale(1.23,1) translate(-190,0)">
- opacity="0.9"
- <span className="opacity-70">transparent png · replace me</span>

Keep the original Framer Motion / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-c7e8e825a7ed/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
