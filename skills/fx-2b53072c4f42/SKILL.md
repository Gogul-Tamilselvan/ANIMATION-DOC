---
name: fx-2b53072c4f42
description: "Recreate Interactive — original sequence from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Interactive — original sequence

Use the [implementation guide](../../documentation/fx-2b53072c4f42.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 1–168; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.marquee-track, .scroll-progress i, [data-petals], .petal, [data-flare], .diya-flame, .diya-glow, [data-thread], [data-light], .editorial-portrait .rising-figure img, .editorial, .cursor-ring`.

- Original authored Interactive motion and interactions. Inspect the attached complete source, local imports and styles together.
- const spins=gsap.utils.toArray<HTMLElement>('[data-spin]').map(el=>{const s=parseFloat(el.dataset.spin||'60');return gsap.to(el,{rotation:s>0?360:-360,duration:Math.abs(s),repeat:-1,ease:'none'});});
- gsap.fromTo('.scroll-progress i',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
- gsap.fromTo(ring,{x,y,scale:.2,opacity:.9},{scale:2.6,opacity:0,duration:1.3,ease:'power2.out',onComplete:()=>ring.remove()});
- .to(p,{x:x+Math.cos(angle)*dist,y:y+Math.sin(angle)*dist*.75,duration:.75,ease:'power3.out'})
- .to(p,{y:`+=${gsap.utils.random(220,380)}`,x:`+=${gsap.utils.random(-70,70)}`,rotation:`+=${gsap.utils.random(-300,300)}`,duration:gsap.utils.random(2.4,3.6),ease:'sine.in'},'>-.15')
- .to(p,{opacity:0,duration:.9},'-=.9');
- const flare=()=>{gsap.timeline().to(parts,{scale:1.45,duration:.22,ease:'power2.out',overwrite:true}).to(parts,{scale:1,duration:1,ease:'elastic.out(1,.35)'});};
- gsap.fromTo(ring,{x,y,scale:.2,opacity:1},{scale:3.2,opacity:0,duration:1.1,ease:'power2.out',onComplete:()=>ring.remove()});
- .fromTo(s,{x,y,scale:gsap.utils.random(.6,1.4),opacity:1},{x:x+gsap.utils.random(-130,130),y:y-gsap.utils.random(110,300),duration:life,ease:'power2.out'},0)
- .to(s,{opacity:0,duration:life*.45,ease:'power1.in'},life*.55);
- const layers=gsap.utils.toArray<HTMLElement>('[data-depth]').map(el=>({d:parseFloat(el.dataset.depth||'0'),x:gsap.quickTo(el,'x',{duration:1.1,ease:'power3'}),y:gsap.quickTo(el,'y',{duration:1.1,ease:'power3'})}));
- const lx=gsap.quickTo(light,'x',{duration:.7,ease:'power3'}),ly=gsap.quickTo(light,'y',{duration:.7,ease:'power3'});
- const ry=gsap.quickTo(bride,'rotationY',{duration:1.2,ease:'power3'}),rx=gsap.quickTo(bride,'rotationX',{duration:1.2,ease:'power3'});
- const rx=gsap.quickTo(el,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(el,'rotationY',{duration:.6,ease:'power3'});
- const mx=gsap.quickTo(el,'x',{duration:.8,ease:'elastic.out(1,.45)'}),my=gsap.quickTo(el,'y',{duration:.8,ease:'elastic.out(1,.45)'});
- const rx=gsap.quickTo(ring,'x',{duration:.5,ease:'power3'}),ry=gsap.quickTo(ring,'y',{duration:.5,ease:'power3'}),dx=gsap.quickTo(dot,'x',{duration:.12}),dy=gsap.quickTo(dot,'y',{duration:.12});

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-2b53072c4f42/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
