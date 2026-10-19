---
name: fx-b9ac60985d38
description: "Recreate Diya flare, aarti spark shower from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Diya flare, aarti spark shower

Use the [implementation guide](../../documentation/fx-b9ac60985d38.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 60–80; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-flare]`.

- Lamp hover scales flame/glow1.45 in .22s then elastic settles1s; click adds .2→3.2 ring1.1s and22 sparks rising110–300px over1.3–2.2s.
- const flare=()=>{gsap.timeline().to(parts,{scale:1.45,duration:.22,ease:'power2.out',overwrite:true}).to(parts,{scale:1,duration:1,ease:'elastic.out(1,.35)'});};
- gsap.fromTo(ring,{x,y,scale:.2,opacity:1},{scale:3.2,opacity:0,duration:1.1,ease:'power2.out',onComplete:()=>ring.remove()});
- .fromTo(s,{x,y,scale:gsap.utils.random(.6,1.4),opacity:1},{x:x+gsap.utils.random(-130,130),y:y-gsap.utils.random(110,300),duration:life,ease:'power2.out'},0)
- .to(s,{opacity:0,duration:life*.45,ease:'power1.in'},life*.55);

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-b9ac60985d38/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
