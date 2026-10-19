---
name: fx-125d91bd2991
description: "Recreate Responsive dilated-alpha sticker outline from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# Responsive dilated-alpha sticker outline

Use the [implementation guide](../../documentation/fx-125d91bd2991.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/components/ui/StickerCutout.tsx) around lines 33–80; the excerpt alone may depend on its surrounding state.

Trigger: Render / resize. 

- const [radius, setRadius] = useState(10)
- setRadius(Math.max(3, Math.round(entry.contentRect.width * ratio)))
- <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
- <filter id={id} x="-25%" y="-20%" width="150%" height="140%" colorInterpolationFilters="sRGB">
- <feMorphology in="SourceAlpha" operator="dilate" radius={radius} result="spread" />

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-125d91bd2991/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
