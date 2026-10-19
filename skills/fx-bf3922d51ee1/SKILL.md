---
name: fx-bf3922d51ee1
description: "Recreate fire — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# fire — original sequence

Use the [implementation guide](../../documentation/fx-bf3922d51ee1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/lib/fire.js) around lines 1–170; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Real-time fire — a WebGL fragment shader, not particles.  Flames are built the way real fire looks: turbulent noise (fbm) scrolling upward, domain-warped by a second, slower noise so the tongues curl and split; the "temperature" falls off with height; temperature is mapped through a black-body ramp (deep red → orange → yellow → white-hot core).  Two emitters, mixed by uniforms:   uSides — fire climbing the left and right edges of the frame   uFloor — a burning horizon along the bottom Interactive: uMouse raises heat under the cursor, uWind leans the flames, uHeat (mouse speed / scroll velocity) makes them roar.  Rendered at reduced resolution (fire is soft) and composited with mix-blend-mode: screen, so it adds light to the scene like real flame.
- const VERT = `
- const FRAG = `

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-bf3922d51ee1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
