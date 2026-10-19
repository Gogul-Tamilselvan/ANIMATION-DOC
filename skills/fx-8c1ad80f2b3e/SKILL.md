---
name: fx-8c1ad80f2b3e
description: "Recreate Petal offering and ripple from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Petal offering and ripple

Use the [implementation guide](../../documentation/fx-8c1ad80f2b3e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 40–58; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `[data-petals]`.

- Stage tap creates expanding ring .2→2.6 over1.3s and 11 petals launched50–170px then falling220–380px over2.4–3.6s with random rotation and .9s fade.
- gsap.fromTo(ring,{x,y,scale:.2,opacity:.9},{scale:2.6,opacity:0,duration:1.3,ease:'power2.out',onComplete:()=>ring.remove()});
- .to(p,{x:x+Math.cos(angle)*dist,y:y+Math.sin(angle)*dist*.75,duration:.75,ease:'power3.out'})
- .to(p,{y:`+=${gsap.utils.random(220,380)}`,x:`+=${gsap.utils.random(-70,70)}`,rotation:`+=${gsap.utils.random(-300,300)}`,duration:gsap.utils.random(2.4,3.6),ease:'sine.in'},'>-.15')
- .to(p,{opacity:0,duration:.9},'-=.9');

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8c1ad80f2b3e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
