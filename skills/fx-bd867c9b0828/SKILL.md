---
name: fx-bd867c9b0828
description: "Recreate ingredients · Ingredient Scene from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# ingredients · Ingredient Scene

Use the [implementation guide](../../documentation/fx-bd867c9b0828.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/ingredients.tsx) around lines 95–146; the excerpt alone may depend on its surrounding state.

Trigger: Pointer hover. 

- field.current?.style.setProperty("--px", x.toFixed(3)); field.current?.style.setProperty("--py", y.toFixed(3));
- style={{ "--x": `${p.x}vw`, "--y": `${p.y}vh`, "--depth": p.depth, "--size": `${p.size}px`, "--r": `${p.rot}deg`, "--dur": `${p.dur}s`, "--delay": `${p.delay}s` } as CSSProperties}>
- <ul className="highlight-list">{details.highlights.map((item, i) => <li key={item} style={{ "--i": i } as CSSProperties}><span className="tick"><Check size={11} strokeWidth={2.4}/></span>{item}</li>)}</ul>

Keep the original WebGL / Three.js / requestAnimationFrame / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-bd867c9b0828/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
