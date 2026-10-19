---
name: fx-6580ebc2d1fd
description: "Recreate Gold silk veil transition from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Gold silk veil transition

Use the [implementation guide](../../documentation/fx-6580ebc2d1fd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/SilkVeil.tsx) around lines 1–162; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-fabric="gold"]`.

- 72x48 WebGL cloth mesh uses layered sine displacement, movement-amplified ripples, pointer indentation and normal-derived specular; scroll enters from above, holds verse, exits below; gold gain1.32.
- const VERT=`
- const FRAG=`
- const SX=72,SY=48;
- const U={time:u('u_time'),p:u('u_p'),m:u('u_m'),aspect:u('u_aspect'),shadow:u('u_shadow'),touch:u('u_touch'),mouse:u('u_mouse'),cover:u('u_cover'),has:u('u_has'),gain:u('u_gain'),base:u('u_base'),tex:u('u_tex')};

Keep the original React / GSAP / ScrollTrigger / WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-6580ebc2d1fd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Missing saree textures: /assets/saree/gold.webp, /assets/saree/red.webp, /assets/saree/tissue.webp; Original gold/red/tissue saree textures and four source font files are absent. Original colored shader fallback is not a faithful textured silk reproduction; retain missing-asset status.
