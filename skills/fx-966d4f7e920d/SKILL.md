---
name: fx-966d4f7e920d
description: "Recreate photo turn renderer · create Photo Turn from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# photo turn renderer · create Photo Turn

Use the [implementation guide](../../documentation/fx-966d4f7e920d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/photo-turn-renderer.ts) around lines 20–66; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- const angle=product.rearImage?requestedAngle:Math.sin(requestedAngle)*.55;
- ctx.drawImage(front,0,0,w,h);
- ctx.drawImage(photo,safeX,top*photo.height,sampleWidth,(bottom-top)*photo.height,x,top*h,1,(bottom-top)*h);

Keep the original Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-966d4f7e920d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
