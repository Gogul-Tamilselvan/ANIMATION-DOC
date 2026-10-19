---
name: fx-34ac1b74d73b
description: "Recreate Risein keyframe effect from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# Risein keyframe effect

Use the [implementation guide](../../documentation/fx-34ac1b74d73b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes riseIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
- .hero h1{position:relative;font-size:clamp(5rem,12.65vw,13rem);font-weight:400;line-height:1.25;letter-spacing:-.072em;margin:0 34px;white-space:nowrap;animation:riseIn 1s .1s both}
- .hero-message{animation:riseIn 1s .25s both}
- .hero-feature{width:230px;border-radius:19px;background:#f6f6f1;padding:8px;color:var(--ink);transition:transform .4s;animation:riseIn 1s .4s both;flex-shrink:0}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-34ac1b74d73b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
