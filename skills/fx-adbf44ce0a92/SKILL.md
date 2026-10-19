---
name: fx-adbf44ce0a92
description: "Recreate Liveping keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Liveping keyframe effect

Use the [implementation guide](../../documentation/fx-adbf44ce0a92.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 8–8; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes livePing { 0% { box-shadow: 0 0 0 0 rgb(47 191 113 / .55) } 80%, 100% { box-shadow: 0 0 0 8px rgb(47 191 113 / 0) } }
- .mega-live i { width: 7px; height: 7px; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }
- .live-chip-dot { width: 7px; height: 7px; border-radius: 50%; background: #2fbf71; flex-shrink: 0; animation: livePing 1.8s infinite }
- #journey-explorer.autoplay-running .autoplay-toggle i { animation: livePing 1.8s infinite }
- .dp-live i { width: 6px; height: 6px; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }
- .li-live i { width: 7px; height: 7px; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }
- .flow-state.running i { animation: livePing 1.8s infinite }
- .footer-kicker .live-chip-dot { animation: livePing 1.8s infinite }
- .vp-state.live i { width: .55em; height: .55em; border-radius: 50%; background: #2fbf71; animation: livePing 1.8s infinite }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-adbf44ce0a92/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
