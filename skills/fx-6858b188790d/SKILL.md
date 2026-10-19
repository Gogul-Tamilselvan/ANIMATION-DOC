---
name: fx-6858b188790d
description: "Recreate main · build Logo from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · build Logo

Use the [implementation guide](../../documentation/fx-6858b188790d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 50–120; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- var wmGold = el('linearGradient', { id: 'lgWmGold', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 1000, x2: 1600, y2: 1180 }, defs);
- var selGold = el('linearGradient', { id: 'lgSelGold', gradientUnits: 'userSpaceOnUse', x1: 280, y1: 0, x2: 1320, y2: 0 }, defs);
- // clip for the specular sweep across the M
- var clip = el('clipPath', { id: 'lgSheenClip' }, defs);
- var clipRect = el('rect', { x: -420, y: 240, width: 260, height: 480, transform: 'skewX(-18)' }, clip);
- fill: 'none', stroke: 'url(#lgGold)', 'stroke-width': D.ring.w + 1,
- pathLength: 1000, 'stroke-dasharray': 1000, 'stroke-dashoffset': 1000,
- transform: 'rotate(-90 ' + EC.x + ' ' + EC.y + ')'
- stroke: '#f4d98d', 'stroke-width': 2.6, opacity: 0
- opacity: 0, 'clip-path': 'url(#lgSheenClip)'
- var gMahCream = el('g', { id: 'lgMahCream', opacity: 0 }, gAll);
- var bright = el('filter', { id: 'lgBright', x: '-25%', y: '-25%', width: '150%', height: '150%' }, defs);
- var sweepClip = el('clipPath', { id: 'lgSweepClip' }, defs);
- var sweepRect = el('rect', { x: -900, y: -500, width: 300, height: 2400, transform: 'skewX(-16)' }, sweepClip);
- var sheen = el('use', { id: 'lgSheen', 'clip-path': 'url(#lgSweepClip)', filter: 'url(#lgBright)', opacity: 0 }, svg);
- return { ring: ring, mStroke: mStroke, sheenRect: clipRect, sweepRect: sweepRect, sheen: sheen };

Keep the original GSAP / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-6858b188790d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
