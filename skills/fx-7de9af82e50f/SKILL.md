---
name: fx-7de9af82e50f
description: "Recreate Organic molten-ink portal fragment shader from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# Organic molten-ink portal fragment shader

Use the [implementation guide](../../documentation/fx-7de9af82e50f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/portal/portal.js) around lines 19–111; the excerpt alone may depend on its surrounding state.

Trigger: Portal CTA click. Target: `.portal`.

- float fbm (vec2 p) {
- float n1 = fbm(uv * 3.0 + vec2(u_time * 0.06, -u_time * 0.04));
- float n2 = fbm(uv * 7.0 - vec2(u_time * 0.09, u_time * 0.05));
- float cover = 1.0 - smoothstep(R - feather, R + feather * 0.35, dw);
- float hole = 1.0 - smoothstep(R2 - feather2, R2 + feather2 * 0.4, d2 + warp2);
- float mask = cover * (1.0 - hole);
- // (derived from the two fields already computed — no extra fbm calls)
- float rimC = smoothstep(R - feather * 1.6, R - feather * 0.2, dw) * cover;
- float rimO = smoothstep(R2 - feather2 * 1.7, R2 - feather2 * 0.2, d2 + warp2) * hole;
- float alpha = clamp(mask + spill * 0.85, 0.0, 1.0);
- vec3 outCol = col * mask + emberCol * spill * 0.8;

Keep the original WebGL / GLSL / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-7de9af82e50f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
