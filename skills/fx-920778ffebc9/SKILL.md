---
name: fx-920778ffebc9
description: "Recreate Video Art Frame · treatment from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Video Art Frame · treatment

Use the [implementation guide](../../documentation/fx-920778ffebc9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/intro/VideoArtFrame.tsx) around lines 127–234; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- keyBand ? `url(#${filterId})` : '',
- .filter(Boolean)
- const edge = `linear-gradient(to right, transparent 0, #000 ${feather}%, #000 ${100 - feather}%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 ${(feather * 0.7).toFixed(1)}%, #000 ${(100 - feather * 0.7).toFixed(1)}%, transparent 100%)`
- maskImage: edge,
- maskComposite: 'intersect' as const,
- const mediaStyle = { objectFit, objectPosition, filter: treatment }
- <filter
- id={filterId}
- </filter>
- transform: `translate3d(calc(var(--tx, 0) * ${drift}px), calc(var(--ty, 0) * ${(drift * 0.75).toFixed(2)}px), 0)`,
- willChange: drift ? 'transform' : undefined,
- * shadow — just the ground going darker where something stands on it. Then one

Keep the original SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-920778ffebc9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
