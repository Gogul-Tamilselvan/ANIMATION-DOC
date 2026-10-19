---
name: fx-aaf6ea4550ab
description: "Recreate Tunnel Type — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Tunnel Type — original sequence

Use the [implementation guide](../../documentation/fx-aaf6ea4550ab.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/lab/TunnelType.tsx) around lines 1–450; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- TUNNEL TYPE — the live Three.js Gallery Tunnel, visible only through huge typography.  Pipeline:   LIVE WEBGL CANVAS  →  COMPOSITOR MASK  →  LETTERFORMS  · The tunnel is the user-supplied Originkit implementation, ported intact:   Three.js scene · PerspectiveCamera · 15 recycled segments · grid tubes ·   floor/ceiling/wall slab slots · vibrant color materials · image textures   with fade-in · fog · camera-chase interpolation · DPR cap · resize. · The canvas renders opaque (the tunnel's own dark world). A raster of   "GIREESH" — drawn with the page's real loaded display font — is applied   as a CSS mask ON the canvas element. Masking happens in the compositor:   the WebGL loop keeps running untouched, so the 3D world moves while the   stationary letters act as windows into it. · Wheel / touch drive the camera forward through the tunnel (with a slow   idle drift so it never feels dead); the pointer shifts the camera   subtly on x/y. Reduced motion renders a single static frame. · If WebGL is unavailable the component degrades to solid ink type.
- const TUNNEL_WIDTH = 2;
- const TUNNEL_HEIGHT = 1.8;
- const SEGMENT_DEPTH = 1;
- const NUM_SEGMENTS = 15;
- const LINE_RADIUS = 0.003;
- const SCROLL_TO_Z = 0.05;
- const CAMERA_CHASE = 0.1;
- const FADE_IN = 1;
- const FOG_FAR = NUM_SEGMENTS * SEGMENT_DEPTH * 0.95;
- const BACKGROUND = "#0a0a0c";
- const LINE_COLOR = "#9a9aa0";
- const LINE_OPACITY = 0.5;
- const COLORS = ["#FF6A00", "#AB54F7", "#FF2E0F", "#0072E3", "#00AA3C", "#FFB200"];
- const GRID = 4;
- const FADE_PORTION = 1; /* fog reaches the full depth, like the reference */
- const IMAGES = [
- const IDLE_SPEED = 0.9; /* slow forward drift so the world never freezes */
- const WHEEL_GAIN = 0.045; /* wheel px → tunnel travel */
- const MOUSE_X = 0.11; /* max sideways camera shift (world units) */
- const MOUSE_Y = 0.07;

Keep the original React / Three.js / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-aaf6ea4550ab/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
