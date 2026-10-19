---
name: fx-09d23d54873d
description: "Recreate flavour marquee · Flavour Marquee from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# flavour marquee · Flavour Marquee

Use the [implementation guide](../../documentation/fx-09d23d54873d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/flavour-marquee.tsx) around lines 18–76; the excerpt alone may depend on its surrounding state.

Trigger: Pointer movement. 

- row.style.transform = `translate3d(${offset.current.toFixed(2)}px,0,0)`;
- measure(); offset.current ??= inset - REAL * loop; row.style.transform = `translate3d(${offset.current}px,0,0)`;
- const release = () => { if (drag.current) setTimeout(() => { drag.current = null; }, 0); };
- onPointerLeave={() => { slow.current = false; release(); }}
- onPointerMove={e => { const d = drag.current; if (!d) return; if (Math.abs(e.clientX - d.x) > 6) d.moved = true; if (d.moved) offset.current = d.from + e.clientX - d.x; }}
- onPointerUp={release} onPointerCancel={() => { drag.current = null; }}
- <div ref={track} className="flavour-track">{Array.from({length: COPIES}, (_, copy) => products.map((product, i) => {

Keep the original requestAnimationFrame / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-09d23d54873d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
