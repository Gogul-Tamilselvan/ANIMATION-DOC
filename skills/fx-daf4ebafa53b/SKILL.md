---
name: fx-daf4ebafa53b
description: "Recreate Hover smile and periodic facial expression from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hover smile and periodic facial expression

Use the [implementation guide](../../documentation/fx-daf4ebafa53b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/components/hero/AnimatedFace.tsx) around lines 101–361; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Hover or15–29s timer smiles for2.1s: eyebrows lift1.6px, neutral/smile mouth paths crossfade.26s, cheeks fade.35s and eye squints accompany it; face breathes -2.2px every7.5s.
- const lidTransition = { duration: blink ? 0.075 : 0.22, ease: ease.ink }
- <motion.g animate={dart} transition={{ duration: 0.42, ease: ease.paper }}>
- transition={reduced ? { duration: 0 } : { duration: 0.95, delay: cue.face, ease: ease.paper }}
- ? { duration: 0 }
- : { duration: 7.5, repeat: Infinity, ease: ease.breath, delay: cue.face }
- transition={{ duration: 0.4, ease: ease.paper }}
- transition={{ duration: 0.26, ease: ease.soft }}
- transition={{ duration: 0.26, ease: ease.soft }}
- transition={{ duration: 0.35, ease: ease.soft }}

Keep the original React / Framer Motion / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-daf4ebafa53b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
